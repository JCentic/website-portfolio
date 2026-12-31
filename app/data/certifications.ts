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
    name: 'Python Essentials 1',
    issuer: 'Cisco',
    date: 'Dec 2026',
    image: 'https://images.credly.com/images/68c0b94d-f6ac-40b1-a0e0-921439eb092e/image.png',
    verifyUrl: 'https://www.credly.com/badges/c9488260-446f-4a55-a01f-d77b9303c969/public_url'
  },
  {
    name: 'AI Fundamentals: Foundations for Understanding AI',
    issuer: 'Cisco',
    date: 'Dec 2026',
    image: 'https://images.credly.com/images/fa29f782-3029-44f9-9fb1-631c3278a68a/blob',
    verifyUrl: 'https://www.credly.com/badges/71bbbcd5-6d3c-4f3c-9682-911b228c9650/public_url'
  },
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
