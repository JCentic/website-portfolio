export interface Certification {
  name: string
  issuer: string
  date: string
  verifyUrl?: string
  image?: string
}

// Add real certifications here; the page lists them automatically
export const certifications: Certification[] = [
  {
    name: 'Ethical Hacker',
    issuer: 'Cisco',
    date: 'Dec 2026',
    image: 'https://images.credly.com/images/242902b5-f527-42ad-865e-977c9e1b5b58/image.png',
    verifyUrl: 'https://www.credly.com/badges/a2fcfc1d-0cde-483b-9e4d-16de6b8ae0a9/public_url'
  },
  {
    name: 'CCNA: Switching, Routing, and Wireless Essentials',
    issuer: 'Cisco',
    date: 'Nov 2025',
    image: 'https://images.credly.com/images/f4ccdba9-dd65-4349-baad-8f05df116443/CCNASRWE__1_.png',
    verifyUrl: 'https://www.credly.com/badges/423967e6-ac9a-43a1-a66d-9b4779e2ab40/public_url'
  }
]
