export interface Certification {
  name: string
  issuer: string
  date: string
  verifyUrl?: string
}

// Add real certifications here; the page lists them automatically
export const certifications: Certification[] = [
  {
    name: 'Ethical Hacker',
    issuer: 'Cisco',
    date: 'Dec 2026',
    verifyUrl: 'https://www.credly.com/badges/a2fcfc1d-0cde-483b-9e4d-16de6b8ae0a9/public_url'
  },
  {
    name: 'CCNA: Switching, Routing, and Wireless Essentials',
    issuer: 'Cisco',
    date: 'Nov 2025',
    verifyUrl: 'https://www.credly.com/badges/423967e6-ac9a-43a1-a66d-9b4779e2ab40/public_url'
  }
]
