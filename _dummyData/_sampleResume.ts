import { ResumeType } from "@/sections/resume/formSchema";

export const _sampleResume: ResumeType = {
  contact: {
    name: 'Oluwaseun Adeyemi', // Name matching cover letter
    jobTitle: 'Frontend Developer', // Job title relevant to the cover letter
    profession: 'software developer',
    photoUrl: 'https://example.com/oluwaseun-adeyemi.jpg', // Placeholder photo URL
    dateOfBirth: new Date('1990-01-01'), // Placeholder date of birth
    gender: 'Male',
    nationality: 'Nigerian',
    maritalStatus: 'Single', // Marital status
    email: 'oluwaseun.adeyemi@example.com',
    phone: '+234-803-123-4567',
    linkedIn: 'https://www.linkedin.com/in/oluwaseunadeyemi',
    github: 'https://github.com/oluwaseunadeyemi',
    website: 'https://oluwaseunadeyemi.dev',
    address: '12B Adeola Odeku Street, Victoria Island, Lagos, Nigeria',
    summary: `
      Experienced Frontend Developer with over three years in building dynamic web applications. Skilled in React, JavaScript, and CSS, with a strong understanding of the latest web technologies and best practices. Proven ability to work in agile teams and contribute to high-quality, user-centric products.
    `,
  },
  skills: [
    { name: 'React', proficiency: 'Expert' },
    { name: 'JavaScript', proficiency: 'Expert' },
    { name: 'CSS', proficiency: 'Advanced' },
    { name: 'HTML', proficiency: 'Expert' },
    { name: 'Agile Methodologies', proficiency: 'Advanced' },
  ],
  education: [
    {
      institution: 'University of Lagos',
      degree: 'Bachelor of Science',
      fieldOfStudy: 'Computer Science',
      startDate: new Date('2009-09-01'),
      endDate: new Date('2013-06-30'),
      isCurrent: false,
      grade: 'Second Class Upper',
      activities: 'Computer Science Club, Hackathon Participant',
      description: 'Specialized in software development and web technologies, gaining practical experience through projects and internships.',
    },
  ],
  experience: [
    {
      company: 'XYZ Software',
      role: 'Frontend Developer',
      startDate: new Date('2021-01-01'),
      endDate: null,
      isCurrent: true,
      responsibilities: 'Developing and maintaining user interfaces for web applications using React, JavaScript, and CSS.',
      achievements: [
        'Led the redesign of the company website, improving user engagement by 30%.',
        'Implemented a new component library that reduced development time by 20%.',
      ],
    },
    {
      company: 'ABC Technologies',
      role: 'Junior Frontend Developer',
      startDate: new Date('2018-06-01'),
      endDate: new Date('2020-12-31'),
      isCurrent: false,
      responsibilities: 'Assisted in building responsive web applications and collaborated with UX designers.',
      achievements: [
        'Contributed to the successful launch of a mobile-friendly application that increased traffic by 25%.',
        'Improved page load times through optimized coding practices.',
      ],
    },
  ],
  projects: [
    {
      projectName: 'Personal Portfolio Website',
      description: 'Developed a personal portfolio website to showcase my projects and skills using React.',
      technologies: ['React', 'CSS', 'JavaScript'],
      startDate: new Date('2023-01-01'),
      endDate: new Date('2023-03-01'),
      link: 'https://oluwaseunadeyemi.dev',
    },
  ],
  certifications: [
    {
      certificationName: 'Certified Frontend Developer',
      issuingOrganization: 'FreeCodeCamp',
      issueDate: new Date('2023-05-01'),
      expirationDate: null,
      credentialID: 'FCC123456',
      credentialURL: 'https://www.freecodecamp.org/',
    },
  ],
  languages: [
    { language: 'English', proficiency: 'Native' },
    { language: 'Yoruba', proficiency: 'Fluent' },
  ],
  volunteerExperience: [
    {
      organization: 'Code for Nigeria',
      role: 'Volunteer Web Developer',
      startDate: new Date('2022-06-01'),
      endDate: new Date('2023-05-01'),
      responsibilities: 'Assisted in developing web applications for non-profit organizations.',
    },
  ],
  publications: [
    {
      title: 'Building Responsive Web Applications',
      publisher: 'Nigerian Tech Journal',
      publicationDate: new Date('2023-09-01'),
      link: 'https://nigeriantechjournal.com/building-responsive-apps',
    },
  ],
  awards: [
    {
      awardName: 'Best Developer Award',
      awardingOrganization: 'XYZ Software',
      dateReceived: new Date('2023-12-01'),
      description: 'Recognized for outstanding performance and contributions to the development team.',
    },
  ],
  hobbies: [
    { hobby: 'Football' },
    { hobby: 'Reading' },
    { hobby: 'Traveling' },
  ],
  references: [
    {
      name: 'Emeka Uche',
      relationship: 'Former Manager',
      email: 'emeka.uche@xyzsoftware.com',
      phone: '+234-805-678-1234',
      company: 'XYZ Software',
      position: 'CTO',
    },
    {
      name: 'Funmi Adeyemi',
      relationship: 'Colleague',
      phone: '+234-803-876-5432',
      email: 'funmi.adeyemi@abctech.com',
      company: 'ABC Technologies',
      position: 'Senior Frontend Developer',
    },
  ],
  socials: [
    {
      platform: 'LinkedIn',
      link: 'https://www.linkedin.com/in/oluwaseunadeyemi',
    },
    {
      platform: 'GitHub',
      link: 'https://github.com/oluwaseunadeyemi',
    },
  ],
};
