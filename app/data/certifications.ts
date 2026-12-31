export interface Certification {
  name: string
  issuer: string
  date: string
  verifyUrl?: string
}

// Add real certifications here; the page lists them automatically
export const certifications: Certification[] = []
