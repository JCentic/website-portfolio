export interface Project {
  id: number
  title: string
  description: string
  tags: string[]
  githubUrl: string
  demoUrl: string
  imageUrl: string
  category: 'programming' | 'academic'
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'CyberMorph (Capstone)',
    description: 'An AI-powered cybersecurity simulation mobile game designed for interactive security training, featuring cloud integration and dynamic network topologies.',
    tags: ['3rd Year', 'Vue.js', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Godot', 'Render', 'Vercel', 'PostgreSQL', 'Neon', 'Reinforcement Learning'],
    githubUrl: 'https://github.com/JCentic',
    demoUrl: 'https://cyber-morph-portal.vercel.app/',
    imageUrl: '/images/projects/cybermorph.png',
    category: 'programming'
  },
  {
    id: 2,
    title: 'Sari-sari Store Management System',
    description: 'An application I created to help local stores track inventory, daily sales, and print receipts.',
    tags: ['3rd Year', 'React-Native', 'React-Expo', 'Tailwind CSS', 'JavaScript', 'SQLite', 'Self Project'],
    githubUrl: 'https://github.com/JCentic/store-management',
    demoUrl: '',
    imageUrl: '/images/projects/store-management.png',
    category: 'programming'
  },
  {
    id: 3,
    title: 'DNSC Clothing Store',
    description: 'An E-commerce Platform (Customer & Admin) for DNSC Clothing Store, featuring an Inventory Management System for monitoring sales, new stocks, and store inventory.',
    tags: ['2nd Year', 'PHP', 'JavaScript', 'Bootstrap', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/YuKennnn/DNSC_SMS',
    demoUrl: '',
    imageUrl: '/images/projects/dnsc-store.png',
    category: 'programming'
  },
  {
    id: 4,
    title: 'PEasy Builder',
    description: 'A custom PC builder web application that lets users select components, check part compatibility, and shop for parts.',
    tags: ['2nd Year', 'PHP', 'JavaScript', 'CSS', 'XAMPP', 'MySQL'],
    githubUrl: 'https://github.com/JCentic/PeasyShopBuilder',
    demoUrl: '',
    imageUrl: '/images/projects/peasy-builder.png',
    category: 'programming'
  },
  {
    id: 5,
    title: 'Taskenture',
    description: 'A gamified task management system that transforms daily chores into an adventure.',
    tags: ['2nd Year', 'Laravel', 'Javascript', 'Bootstrap', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/panzerweb/taskentureui',
    demoUrl: '',
    imageUrl: '/images/projects/taskenture.png',
    category: 'programming'
  },
  {
    id: 6,
    title: 'Lakbay Plus',
    description: 'An AI travel planning application that will help you plan your trip.',    
    tags: ['3rd Year','Top 9 Overall - School Technopreneurship Competition', 'FastAPI', 'VueJs', 'PostgreSQL', 'Neon'],
    githubUrl: '',
    demoUrl: '',
    imageUrl: '/images/projects/techno.png',
    category: 'programming'
  },
  {
    id: 7,
    title: 'Blood Drive',
    description: 'A Short Film about a group of spies tasked together on a mission to bring down a certain enemy, only to discover a big secret',    
    tags: ['1st Year', 'English', 'Capcut', 'Short Film', 'Video Editor', 'Actor'],
    githubUrl: '', // No github url for academic projects
    demoUrl: '', // No demo url for academic projects
    imageUrl: '/images/projects/short-filmv1.png',
    category: 'academic'
  },
  {
    id: 8,
    title: 'Noche Buena (Skusta Clee Parody)',
    description: "A MTV Spoof of Skusta Clee's Noche Buena. Produced for class requirements.",
    tags: ['1st Year', 'Filipino', 'Capcut', 'Short Film', 'Video Editor', 'Actor'],
    githubUrl: '', // No github url for academic projects
    demoUrl: '', // No demo url for academic projects
    imageUrl: '/images/projects/mtv-spoof.png',
    category: 'academic'
  },
  {
    id: 9,
    title: 'Business Stocks and Finance Management System',
    description: "This is our final presentation on Web Systems and Technologies. We are tasked with making a website with a semi-functional UI using HTML, CSS, and JS. Our website is a management system to help run businesses and manage their stocks and finances. We designed this website for small and big business owners, and we also publish it on GitHub.",
    tags: ['2nd Year', 'HTML', 'CSS', 'JavaScript'],
    githubUrl: '', // No github url for academic projects
    demoUrl: '', // No demo url for academic projects
    imageUrl: '/images/projects/finalv1.png',
    category: 'programming'
  },
  {
    id: 10,
    title: 'School Store Management System',
    description: "Our final project for IT121 was to make a fully functional system with a UI and database. We use Java and MySQL in our system. Our system this time was to help the school manage the institutes clothing's and school accessories in a system shop style. After all, we succeed in defending our proposal to our instructor, Sir Jerson M. Viagedor.",
    tags: ['1st Year', 'Java', 'Drag & Drop', 'GUI', 'Netbeans', 'MySQL', 'CRUD'],
    githubUrl: '', // No github url for academic projects
    demoUrl: '', // No demo url for academic projects
    imageUrl: '/images/projects/crudv1.png',
    category: 'programming'
  },
  {
    id: 11,
    title: 'Daily Savings Tracker',
    description: "This project was under the subject of Computer Programming 2, or IT121, and we were tasked with making a GUI design. Our GUI's purpose was a system that will help a person to track their Daily Savings.",
    tags: ['1st Year', 'Java', 'Drag & Drop', 'GUI', 'Netbeans'],
    githubUrl: '', // No github url for academic projects
    demoUrl: '', // No demo url for academic projects
    imageUrl: '/images/projects/guiv1.png',
    category: 'programming'
  },
  {
    id: 12,
    title: 'Cry of Balintawak',
    description: "SS112 - Reading in Philippine History. Directed and story written by Christial Misal. Final project of RPH. A short dramatic act of the Cry of Balintawak.",
    tags: ['1st Year', 'Short Film', 'Filipino', 'Video Editor', 'Actor'],
    githubUrl: '', // No github url for academic projects
    demoUrl: '', // No demo url for academic projects
    imageUrl: '/images/projects/short-filmv2.png',
    category: 'academic'
  },
]
