export const providers = [
  {
    id: 1,
    name: 'John Smith',
    profession: 'Professional Plumber',
    rating: 4.8,
    reviewCount: 156,
    distance: 2.5,
    hourlyRate: 85,
    responseTime: '15 mins',
    verified: true,
    image: 'https://via.placeholder.com/300x200?text=John+Smith',
    specialties: ['Pipe Repair', 'Installation', 'Emergency'],
    bio: 'Experienced plumber with 15+ years in the field. Licensed, insured, and dedicated to quality work.',
    phone: '+1-555-0101',
    email: 'john.smith@connect.com',
    availability: 'Available tomorrow',
    yearsExperience: 15,
    completedJobs: 500,
    responseRate: 98,
    certificates: ['Master Plumber License', 'EPA Certification', 'First Aid'],
    location: {
      address: '112 Oak Street, Springfield',
      lat: 37.778519,
      lng: -122.405640
    },
    reviews: [
      { id: 1, author: 'Sarah J.', rating: 5, text: 'Professional, punctual, and excellent work quality.', date: '2024-05-10' },
      { id: 2, author: 'Mike D.', rating: 5, text: 'Fixed my leaking pipes quickly. Fair pricing and great communication.', date: '2024-05-05' },
      { id: 3, author: 'Emily C.', rating: 4, text: 'Good service. Arrived on time and completed the job efficiently.', date: '2024-04-28' }
    ]
  },
  {
    id: 2,
    name: 'Sarah Lee',
    profession: 'Licensed Electrician',
    rating: 4.9,
    reviewCount: 203,
    distance: 3.2,
    hourlyRate: 95,
    responseTime: '20 mins',
    verified: true,
    image: 'https://via.placeholder.com/300x200?text=Sarah+Lee',
    specialties: ['Wiring', 'Panel Work', 'Smart Home'],
    bio: 'Expert electrician specializing in residential and commercial work.',
    phone: '+1-555-0102',
    email: 'sarah.lee@connect.com',
    availability: 'Available today',
    yearsExperience: 12,
    completedJobs: 720,
    responseRate: 96,
    certificates: ['Licensed Electrician', 'Smart Home Certified', 'Safety Training'],
    location: {
      address: '220 Market Avenue, Springfield',
      lat: 37.781250,
      lng: -122.411500
    },
    reviews: [
      { id: 4, author: 'Janet L.', rating: 5, text: 'Great electrician! Explained every step and left everything tidy.', date: '2024-06-02' },
      { id: 5, author: 'Dan R.', rating: 5, text: 'Always professional and reliable. Highly recommend.', date: '2024-05-23' }
    ]
  },
  {
    id: 3,
    name: 'Mike Johnson',
    profession: 'Auto Mechanic',
    rating: 4.7,
    reviewCount: 134,
    distance: 4.1,
    hourlyRate: 75,
    responseTime: '30 mins',
    verified: true,
    image: 'https://via.placeholder.com/300x200?text=Mike+Johnson',
    specialties: ['Engine Work', 'Diagnostics', 'Maintenance'],
    bio: 'ASE certified mechanic with expertise in all vehicle types.',
    phone: '+1-555-0103',
    email: 'mike.johnson@connect.com',
    availability: 'Available tomorrow',
    yearsExperience: 14,
    completedJobs: 420,
    responseRate: 94,
    certificates: ['ASE Certification', 'Transmission Specialist', 'Brake Systems'],
    location: {
      address: '320 Auto Way, Springfield',
      lat: 37.783310,
      lng: -122.417050
    },
    reviews: [
      { id: 6, author: 'Nina P.', rating: 5, text: 'Great diagnostic work and honest pricing.', date: '2024-04-18' }
    ]
  },
  {
    id: 4,
    name: 'David Brown',
    profession: 'Carpenter',
    rating: 4.6,
    reviewCount: 89,
    distance: 1.8,
    hourlyRate: 80,
    responseTime: '25 mins',
    verified: true,
    image: 'https://via.placeholder.com/300x200?text=David+Brown',
    specialties: ['Furniture', 'Repairs', 'Custom Work'],
    bio: 'Skilled carpenter with attention to detail and craftsmanship.',
    phone: '+1-555-0104',
    email: 'david.brown@connect.com',
    availability: 'Available in 2 days',
    yearsExperience: 10,
    completedJobs: 310,
    responseRate: 90,
    certificates: ['Carpentry License', 'Finish Carpentry', 'Project Management'],
    location: {
      address: '48 Cedar Court, Springfield',
      lat: 37.780800,
      lng: -122.402980
    },
    reviews: [
      { id: 7, author: 'Nate H.', rating: 5, text: 'Came through with a custom cabinet build that looks amazing.', date: '2024-05-12' }
    ]
  },
  {
    id: 5,
    name: 'Lisa Martinez',
    profession: 'Painter',
    rating: 4.5,
    reviewCount: 76,
    distance: 5.2,
    hourlyRate: 65,
    responseTime: '40 mins',
    verified: true,
    image: 'https://via.placeholder.com/300x200?text=Lisa+Martinez',
    specialties: ['Interior', 'Exterior', 'Specialty Finishes'],
    bio: 'Professional painter with an eye for color and precision.',
    phone: '+1-555-0105',
    email: 'lisa.martinez@connect.com',
    availability: 'Available today',
    yearsExperience: 8,
    completedJobs: 210,
    responseRate: 92,
    certificates: ['Color Specialist', 'Exterior Finishes', 'Safety Training'],
    location: {
      address: '67 Elm Drive, Springfield',
      lat: 37.776900,
      lng: -122.408170
    },
    reviews: [
      { id: 8, author: 'Olivia S.', rating: 5, text: 'Perfect job with clean edges and fast turnaround.', date: '2024-06-05' }
    ]
  },
  {
    id: 6,
    name: 'Tom Wilson',
    profession: 'HVAC Specialist',
    rating: 4.8,
    reviewCount: 145,
    distance: 2.9,
    hourlyRate: 100,
    responseTime: '20 mins',
    verified: true,
    image: 'https://via.placeholder.com/300x200?text=Tom+Wilson',
    specialties: ['Installation', 'Maintenance', 'Emergency Repair'],
    bio: 'Certified HVAC technician with emergency availability.',
    phone: '+1-555-0106',
    email: 'tom.wilson@connect.com',
    availability: 'Available today',
    yearsExperience: 11,
    completedJobs: 380,
    responseRate: 97,
    certificates: ['HVAC Certification', 'Emergency Service', 'Energy Efficiency'],
    location: {
      address: '15 Pine Lane, Springfield',
      lat: 37.779900,
      lng: -122.413500
    },
    reviews: [
      { id: 9, author: 'Clara M.', rating: 5, text: 'Fast, knowledgeable, and great communication.', date: '2024-03-16' }
    ]
  }
]
