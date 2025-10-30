
type DegreeType =
  | "Associate's Degree"
  | "Bachelor's Degree"
  | "Master's Degree"
  | "Doctoral Degree"
  | "Diploma"
  | "Certificate"
  | "High School Diploma"
  | "Advanced Diploma"
  | "Postgraduate Diploma"
  | "Professional Degree"
  | "Honorary Degree"
  | "Graduate Certificate"
  | "Undergraduate Certificate"
  | "Vocational Qualification"
  | "Foundation Degree"
  | "Associate of Arts (AA)"
  | "Associate of Science (AS)"
  | "Bachelor of Arts (BA)"
  | "Bachelor of Science (BS)"
  | "Bachelor of Fine Arts (BFA)"
  | "Bachelor of Business Administration (BBA)"
  | "Bachelor of Engineering (BEng)"
  | "Master of Arts (MA)"
  | "Master of Science (MS)"
  | "Master of Fine Arts (MFA)"
  | "Master of Business Administration (MBA)"
  | "Master of Engineering (MEng)"
  | "Doctor of Philosophy (PhD)"
  | "Doctor of Business Administration (DBA)"
  | "Doctor of Education (EdD)"
  | "Doctor of Medicine (MD)"
  | "Doctor of Dental Surgery (DDS)"
  | "Doctor of Veterinary Medicine (DVM)"
  | "Doctor of Nursing Practice (DNP)"
  | "Juris Doctor (JD)";

export const _degreeTypes: DegreeType[] = [
  "Associate's Degree",
  "Bachelor's Degree",
  "Master's Degree",
  "Doctoral Degree",
  "Diploma",
  "Certificate",
  "High School Diploma",
  "Advanced Diploma",
  "Postgraduate Diploma",
  "Professional Degree",
  "Honorary Degree",
  "Graduate Certificate",
  "Undergraduate Certificate",
  "Vocational Qualification",
  "Foundation Degree",
  "Associate of Arts (AA)",
  "Associate of Science (AS)",
  "Bachelor of Arts (BA)",
  "Bachelor of Science (BS)",
  "Bachelor of Fine Arts (BFA)",
  "Bachelor of Business Administration (BBA)",
  "Bachelor of Engineering (BEng)",
  "Master of Arts (MA)",
  "Master of Science (MS)",
  "Master of Fine Arts (MFA)",
  "Master of Business Administration (MBA)",
  "Master of Engineering (MEng)",
  "Doctor of Philosophy (PhD)",
  "Doctor of Business Administration (DBA)",
  "Doctor of Education (EdD)",
  "Doctor of Medicine (MD)",
  "Doctor of Dental Surgery (DDS)",
  "Doctor of Veterinary Medicine (DVM)",
  "Doctor of Nursing Practice (DNP)",
  "Juris Doctor (JD)"
];

export const _pageSizes = [
  { label: 'A1', width: 1684 },
  { label: 'A2', width: 1191 },
  { label: 'A3', width: 842 },
  { label: 'A4', width: 595 },
  { label: 'A5', width: 420 },
  { label: 'A6', width: 297 },
  { label: 'Letter', width: 816 },
  { label: 'Legal', width: 816 }
];



export const _genders = [
  "Male",
  "Female",
  "Non-binary",
  "Transgender",
  "Genderqueer",
  "Genderfluid",
  "Agender",
  "Bigender",
  "Two-spirit",
  "Gender-nonconforming",
  "Other"
]

export const _marraigeStatus = ['Single', 'Married', 'Divorced', 'Widowed']
export const _professions = [ 
  // Technology and Engineering Fields
  "Software Development",
  "Web Development",
  "Data Science",
  "Cybersecurity",
  "Cloud Computing",
  "Artificial Intelligence",
  "Machine Learning",
  "Network Engineering",
  "DevOps",
  "Software Engineering",
  "Mechanical Engineering",
  "Civil Engineering",
  "Electrical Engineering",
  "Chemical Engineering",
  "Aerospace Engineering",
  "Environmental Engineering",
  "Industrial Engineering",

  // Healthcare and Wellness Fields
  "General Medicine",
  "Nursing",
  "Physical Therapy",
  "Mental Health Counseling",
  "Public Health",
  "Healthcare Administration",
  "Occupational Therapy",
  "Pharmacy",
  "Nutrition and Dietetics",
  "Dental Care",

  // Business and Finance Fields
  "Project Management",
  "Business Development",
  "Financial Analysis",
  "Entrepreneurship",
  "Marketing",
  "Sales",
  "Supply Chain Management",
  "Human Resources",
  "Accounting",
  "Consulting",

  // Legal and Compliance Fields
  "Corporate Law",
  "Intellectual Property Law",
  "Employment Law",
  "Litigation",
  "Regulatory Compliance",
  "Contract Law",
  "Privacy and Data Protection",
  "Tax Law",
  "Environmental Law",
  "Ethics and Compliance",

  // Creative and Design Fields
  "Graphic Design",
  "UI/UX Design",
  "Interior Design",
  "Fashion Design",
  "Architecture",
  "Illustration",
  "Photography",
  "Video Production",
  "Web Design",
  "Animation",

  // Education and Research Fields
  "Teaching",
  "Academic Research",
  "Curriculum Development",
  "Educational Technology",
  "Student Counseling",
  "Linguistics",
  "E-Learning Development",
  "Instructional Design",
  "Scientific Research",
  "Adult Education",

  // Arts and Entertainment Fields
  "Film Production",
  "Screenwriting",
  "Music Production",
  "Theater Arts",
  "Acting",
  "Visual Effects",
  "Cinematography",
  "Music Composition",
  "Directing",
  "Choreography",

  // Environmental and Sustainability Fields
  "Sustainability Consulting",
  "Environmental Engineering",
  "Renewable Energy",
  "Conservation Biology",
  "Environmental Policy",
  "Waste Management",
  "Water Conservation",
  "Ecology",
  "Climate Science",
  "Green Building Practices",

  // Construction and Trades Fields
  "Construction Management",
  "Carpentry",
  "Plumbing",
  "Electrical Work",
  "Masonry",
  "Heavy Equipment Operation",
  "Roofing",
  "Painting and Finishing",
  "Landscaping",
  "Welding",

  // Administrative and Office Fields
  "Office Management",
  "Executive Assistance",
  "Data Entry",
  "Event Coordination",
  "Customer Service",
  "Human Resources",
  "Clerical Support",
  "Bookkeeping",
  "Receptionist Services",
  "Transcription",

  // Hospitality and Tourism Fields
  "Hotel Management",
  "Event Planning",
  "Travel and Tourism",
  "Restaurant Management",
  "Catering",
  "Concierge Services",
  "Front Desk Operations",
  "Bar and Restaurant Service",
  "Resort Management",
  "Tour Guiding",

  // Transportation and Logistics Fields
  "Supply Chain Management",
  "Logistics Coordination",
  "Freight and Shipping",
  "Transportation Planning",
  "Warehousing",
  "Fleet Management",
  "Aviation Operations",
  "Maritime Transportation",
  "Public Transportation Management",
  "Automotive Maintenance",

  // Sports and Fitness Fields
  "Personal Training",
  "Sports Coaching",
  "Sports Medicine",
  "Fitness Instruction",
  "Athletic Conditioning",
  "Yoga Instruction",
  "Pilates Instruction",
  "Sports Psychology",
  "Rehabilitation",
  "Physical Fitness Assessment",

  // Culinary and Food Service Fields
  "Culinary Arts",
  "Pastry Arts",
  "Restaurant Management",
  "Nutrition and Dietetics",
  "Food Safety",
  "Catering",
  "Wine and Beverage Expertise",
  "Food Criticism",
  "Menu Development",
  "Hospitality Management",

  // Miscellaneous Professional Fields
  "Real Estate",
  "Blockchain Technology",
  "Drone Operation",
  "Event Photography",
  "Podcast Production",
  "Calligraphy",
  "3D Printing",
  "Virtual Reality Development",
  "Wine Tasting",
  "Art Restoration"
];

export const _proficiency = ['Beginner', 'Intermediate', 'Advanced', 'Expert']
export const _languageProficiency = ['Basic', 'Conversational', 'Fluent', 'Native']
export const _socialMediaPlatforms = [
  {
    label: "Facebook",
    icon: "FaFacebook",
    platformUrl: "https://www.facebook.com/sharer/sharer.php?u=",
  },
  {
    label: "Twitter",
    icon: "FaTwitter",
    platformUrl: "https://twitter.com/intent/tweet?url=",
  },
  {
    label: "Instagram",
    icon: "mdi:instagram",
    className: "w-4 h-4",
    platformUrl: "", // Instagram does not support direct URL sharing
  },
  {
    label: "LinkedIn",
    icon: "FaLinkedin",
    platformUrl: "https://www.linkedin.com/sharing/share-offsite/?url=",
  },
  {
    label: "YouTube",
    icon: "FaYoutube",
    platformUrl: "", // No direct URL sharing supported for YouTube
  },
  {
    label: "Pinterest",
    icon: "FaPinterest",
    platformUrl: "https://pinterest.com/pin/create/button/?url=",
  },
  {
    label: "Snapchat",
    icon: "FaSnapchat",
    platformUrl: "", // Snapchat doesn't have direct URL sharing
  },
  {
    label: "TikTok",
    icon: "FaTiktok",
    platformUrl: "", // TikTok does not support direct URL sharing
  },
  {
    label: "Reddit",
    icon: "FaReddit",
    platformUrl: "https://reddit.com/submit?url=",
  },
  {
    label: "WhatsApp",
    icon: "FaWhatsapp",
    platformUrl: "https://wa.me/?text=",
  },
  {
    label: "Telegram",
    icon: "FaTelegram",
    platformUrl: "https://t.me/share/url?url=",
  },
  {
    label: "Discord",
    icon: "FaDiscord",
    platformUrl: "", // Discord does not support direct URL sharing
  },
  {
    label: "Tumblr",
    icon: "FaTumblr",
    platformUrl: "https://www.tumblr.com/widgets/share/tool?canonicalUrl=",
  },
  {
    label: "Medium",
    icon: "FaMedium",
    platformUrl: "", // No direct URL sharing supported for Medium
  },
  {
    label: "GitHub",
    icon: "FaGithub",
    platformUrl: "", // No sharing feature for GitHub
  },
  {
    label: "WeChat",
    icon: "FaWeixin",
    platformUrl: "", // WeChat sharing requires app
  },
  {
    label: "QQ",
    icon: "FaQq",
    platformUrl: "", // No direct sharing supported for QQ
  },
  {
    label: "Skype",
    icon: "FaSkype",
    platformUrl: "", // No direct URL sharing supported for Skype
  },
  {
    label: "Vimeo",
    icon: "FaVimeo",
    platformUrl: "", // No sharing feature for Vimeo
  },
  {
    label: "Dribbble",
    icon: "FaDribbble",
    platformUrl: "", // No direct URL sharing supported for Dribbble
  },
  {
    label: "Behance",
    icon: "FaBehance",
    platformUrl: "", // No sharing feature for Behance
  },
  {
    label: "Flickr",
    icon: "FaFlickr",
    platformUrl: "", // No direct URL sharing supported for Flickr
  },
  {
    label: "Slack",
    icon: "FaSlack",
    platformUrl: "", // No sharing feature for Slack
  },
  {
    label: "Twitch",
    icon: "FaTwitch",
    platformUrl: "", // No direct URL sharing supported for Twitch
  },
  {
    label: "Mastodon",
    icon: "FaMastodon",
    platformUrl: "https://mastodon.social/share?url=",
  },
  {
    label: "Goodreads",
    icon: "FaGoodreads",
    platformUrl: "", // No sharing feature for Goodreads
  },
  {
    label: "Quora",
    icon: "FaQuora",
    platformUrl: "", // No direct URL sharing supported for Quora
  },
  {
    label: "Stack Overflow",
    icon: "FaStackOverflow",
    platformUrl: "", // No sharing feature for Stack Overflow
  },
];

export const _commonLanguages = [
  "Mandarin Chinese",
  "Spanish",
  "English",
  "Hindi",
  "Arabic",
  "Portuguese",
  "Bengali",
  "Russian",
  "Japanese",
  "Punjabi",
  "German",
  "Korean",
  "French",
  "Turkish",
  "Italian",
  "Vietnamese",
  "Yoruba",
  "Igbo",
  "Hausa",
  "Swahili"
];
export const _jobSearchFilters = {
  jobTitle: {
    label: "Job Title",
    options: [
      "Software Engineer",
      "Project Manager",
      "Data Analyst",
      "Marketing Manager",
      "Sales Executive",
      "Graphic Designer",
      "HR Specialist",
      "Product Manager",
      "DevOps Engineer",
      "UX/UI Designer",
    ],
  },
  company: {
    label: "Company",
    options: [
      "Google",
      "Microsoft",
      "Amazon",
      "Tesla",
      "Apple",
      "Meta (Facebook)",
      "Netflix",
      "Salesforce",
      "Spotify",
      "Uber",
    ]
  },
  country: {
    label: "Location",
    options: [
        "North America",
        "Europe",
        "Asia",
        "Africa",
        "Australia",
        "South America",
      ]
  },
  salaryRange: {
    label: "Salary Range",
    options: ["$0-$50k", "$50k-$100k", "$100k-$150k", "$150k-$200k", "$200k+"],
    currency: ["USD", "EUR", "GBP", "CAD", "AUD"]
  },
  experienceLevel: {
    label: "Experience Level",
    options: [
      "Internship",
      "Entry level",
      "Mid level",
      "Senior level",
      "Director",
      "Executive",
      "Fellowship",
    ],
    additionalInfo: {
      yearsOfExperience: [
        "0-1 years",
        "2-5 years",
        "6-10 years",
        "10+ years",
      ],
      mentorshipAvailable: ["Yes", "No"],
    },
  },
  jobType: {
    label: "Job Type",
    options: [
      "Full-time",
      "Part-time",
      "Contract",
      "Temporary",
      "Freelance",
      "Internship",
    ]
  },
  industry: {
    label: "Industry",
    options: [
      "Technology",
      "Healthcare",
      "Finance",
      "Education",
      "Manufacturing",
      "Retail",
      "Construction",
      "Hospitality",
      "Marketing & Advertising",
      "Nonprofit",
      "Government",
      "Telecommunications",
      "Energy",
    ]
  },
  remoteOnsite: {
    label: "Remote/On-site",
    options: ["Remote", "On-site", "Hybrid"],
  },
  datePosted: {
    label: "Date Posted",
    options: [
      "Last 24 hours",
      "Last 7 days",
      "Last 14 days",
      "Last 30 days",
      "Any time",
    ],
  },
  skillsRequired: {
    label: "Skills Required",
    options: [
      "Programming",
      "Project Management",
      "Data Analysis",
      "Graphic Design",
      "Communication",
      "Sales",
      "Marketing Strategy",
      "Machine Learning",
      "Cloud Computing",
    ]
  },
  educationLevel: {
    label: "Education Level",
    options: [
      "High School",
      "Associate's Degree",
      "Bachelor's Degree",
      "Master's Degree",
      "Doctorate",
      "Certifications",
    ]
  },
  benefits: {
    label: "Benefits",
    options: [
      "Healthcare",
      "Dental Insurance",
      "Retirement Plan",
      "Paid Time Off",
      "Parental Leave",
      "Flexible Hours",
      "Stock Options",
      "Remote Work Allowance",
      "Professional Development",
      "Gym Membership",
    ]
  },
  jobFunction: {
    label: "Job Function",
    options: [
      "Software Development",
      "Sales",
      "Marketing",
      "Finance",
      "Human Resources",
      "Engineering",
      "Operations",
      "Customer Service",
      "Design",
      "Legal",
      "Product Management",
    ],
  },
  companySize: {
    label: "Company Size",
    options: [
      "Startup (1-50 employees)",
      "Small (51-200)",
      "Medium (201-1000)",
      "Large (1000+ employees)",
    ]
  },
  employmentType: {
    label: "Employment Type",
    options: ["Permanent", "Temporary", "Contract", "Freelance", "Internship"],
  },
  workAuthorization: {
    label: "Work Authorization",
    options: [
      "Citizen",
      "Permanent Resident",
      "Visa Required",
      "Work Permit Available",
      "No Visa Sponsorship",
    ]
  },
  languageRequirements: {
    label: "Language Requirements",
    options: [
      "English",
      "Spanish",
      "French",
      "German",
      "Mandarin",
      "Arabic",
      "Portuguese",
      "Hindi",
      "Other",
    ]
  },
};