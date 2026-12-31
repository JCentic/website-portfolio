# Bakes the soft, blurred edges into the home page photo, so the browser only has to show one picture.
# Needs ffmpeg, which shrinks the result to a small WebP.
# Run again after changing public/images/avatar.png:  powershell -File scripts/fade-photo.ps1
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @'
using System;
using System.Drawing;
using System.Drawing.Imaging;

public static class FadePhoto
{
    // Opacity across one axis: clear at the edge, half at 'mid', solid from 'end' inwards
    static double Ramp(double t, double mid, double end)
    {
        double d = Math.Min(t, 1 - t);
        if (d >= end) return 1;
        return d < mid ? 0.5 * d / mid : 0.5 + 0.5 * (d - mid) / (end - mid);
    }

    public static void Make(string input, string output)
    {
        using (var source = new Bitmap(input))
        {
            int w = source.Width, h = source.Height;
            // Same look as a 7px blur on the 288px photo
            double sigma = 7.0 * w / 288.0;
            int r = (int)Math.Ceiling(sigma * 3);
            var k = new double[2 * r + 1];
            double sum = 0;
            for (int i = -r; i <= r; i++) { k[i + r] = Math.Exp(-i * i / (2 * sigma * sigma)); sum += k[i + r]; }
            for (int i = 0; i < k.Length; i++) k[i] /= sum;

            var px = new double[h, w, 4];
            for (int y = 0; y < h; y++)
                for (int x = 0; x < w; x++)
                {
                    var c = source.GetPixel(x, y);
                    px[y, x, 0] = c.R; px[y, x, 1] = c.G; px[y, x, 2] = c.B; px[y, x, 3] = 1;
                }

            // Outside the photo counts as transparent, like the CSS blur did
            var across = new double[h, w, 4];
            var soft = new double[h, w, 4];
            for (int y = 0; y < h; y++)
                for (int x = 0; x < w; x++)
                    for (int i = -r; i <= r; i++)
                        if (x + i >= 0 && x + i < w)
                            for (int c = 0; c < 4; c++) across[y, x, c] += k[i + r] * px[y, x + i, c];
            for (int y = 0; y < h; y++)
                for (int x = 0; x < w; x++)
                    for (int i = -r; i <= r; i++)
                        if (y + i >= 0 && y + i < h)
                            for (int c = 0; c < 4; c++) soft[y, x, c] += k[i + r] * across[y + i, x, c];

            using (var result = new Bitmap(w, h, PixelFormat.Format32bppArgb))
            {
                for (int y = 0; y < h; y++)
                    for (int x = 0; x < w; x++)
                    {
                        double u = (x + 0.5) / w, v = (y + 0.5) / h;
                        double top = Ramp(u, 0.17, 0.33) * Ramp(v, 0.17, 0.33);
                        double mask = Ramp(u, 0.08, 0.21) * Ramp(v, 0.08, 0.21);
                        double under = soft[y, x, 3] * mask * (1 - top);
                        double alpha = top + under;
                        var rgb = new int[3];
                        for (int c = 0; c < 3; c++)
                        {
                            double blurred = soft[y, x, 3] > 0 ? soft[y, x, c] / soft[y, x, 3] : 0;
                            double value = alpha > 0 ? (px[y, x, c] * top + blurred * under) / alpha : 0;
                            rgb[c] = (int)Math.Round(Math.Max(0, Math.Min(255, value)));
                        }
                        result.SetPixel(x, y, Color.FromArgb((int)Math.Round(alpha * 255), rgb[0], rgb[1], rgb[2]));
                    }
                result.Save(output, ImageFormat.Png);
            }
        }
    }
}
'@
$images = Join-Path $PSScriptRoot '..\public\images'
$png = Join-Path $env:TEMP 'avatar-faded.png'
[FadePhoto]::Make((Join-Path $images 'avatar.png'), $png)
ffmpeg -y -loglevel error -i $png -c:v libwebp -quality 88 (Join-Path $images 'avatar-faded.webp')
if ($LASTEXITCODE -ne 0) { throw 'ffmpeg could not write the WebP' }
Remove-Item $png
