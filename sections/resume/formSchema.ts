import * as yup from 'yup';

// Personal Information Schema
const personalInformationSchema = yup.object().shape({
  name: yup.string(),
  jobTitle: yup.string(),
  profession: yup.string(),
  photoUrl: yup.string().nullable(),
  dateOfBirth: yup.date(),
  gender: yup.string(),
  nationality: yup.string(),
  maritalStatus: yup.string(),
  email: yup.string(),
  phone: yup.string(),
  linkedIn: yup.string().nullable(),
  github: yup.string().nullable(),
  website: yup.string().nullable(),
  address: yup.string(),
  summary: yup.string(),
});

// Skills Schema
export const singleSkillSchema = yup.object().shape({
  name: yup.string(),
  proficiency: yup.string(),
});
const skillsSchema = yup.array().of(singleSkillSchema);

// Education Schema
export const singleEducationSchema = yup.object().shape({
  institution: yup.string(),
  degree: yup.string(),
  fieldOfStudy: yup.string(),
  startDate: yup.date(),
  endDate: yup.date(),
  grade: yup.string(),
  activities: yup.string(),
  isCurrent: yup.boolean().default(false),
  description: yup.string(),
});
const educationSchema = yup.array().of(singleEducationSchema);

// Experience Schema
export const singleExperienceSchema = yup.object().shape({
  company: yup.string(),
  role: yup.string(),
  startDate: yup.date(),
  endDate: yup.date().nullable(),
  isCurrent: yup.boolean().default(false),
  responsibilities: yup.string(),
  achievements: yup.array().of(yup.string()),
});
const experienceSchema = yup.array().of(singleExperienceSchema);

// Projects Schema
export const singleProjectSchema = yup.object().shape({
  projectName: yup.string(),
  description: yup.string(),
  technologies: yup.array().of(yup.string()),
  startDate: yup.date().nullable(),
  endDate: yup.date().nullable(),
  link: yup.string().nullable(),
});
const projectsSchema = yup.array().of(singleProjectSchema);

// Certifications Schema
export const singleCertificationSchema = yup.object().shape({
  certificationName: yup.string(),
  issuingOrganization: yup.string(),
  issueDate: yup.date(),
  expirationDate: yup.date().nullable(),
  credentialID: yup.string().nullable(),
  credentialURL: yup.string().nullable(),
});
const certificationsSchema = yup.array().of(singleCertificationSchema);

// Languages Schema
export const singleLanguageSchema = yup.object().shape({
  language: yup.string(),
  proficiency: yup.string(),
});
const languagesSchema = yup.array().of(singleLanguageSchema);

// Volunteer Experience Schema
const volunteerExperienceSchema = yup.array().of(
  yup.object().shape({
    organization: yup.string(),
    role: yup.string(),
    startDate: yup.date(),
    endDate: yup.date(),
    responsibilities: yup.string(),
  })
);

// Publications Schema
export const singlePublicationSchema = yup.object().shape({
  title: yup.string(),
  publisher: yup.string(),
  publicationDate: yup.date(),
  link: yup.string().nullable(),
});
const publicationsSchema = yup.array().of(singlePublicationSchema);

// Awards Schema
export const singleAwardSchema = yup.object().shape({
  awardName: yup.string(),
  awardingOrganization: yup.string(),
  dateReceived: yup.date(),
  description: yup.string().nullable(),
});
export const awardsSchema = yup.array().of(singleAwardSchema);

// Hobbies and Interests Schema
const hobbiesAndInterestsSchema = yup.array().of(
  yup.object().shape({
    hobby: yup.string(),
  })
);

// References Schema
export const singleReferenceSchema = yup.object().shape({
  name: yup.string(),
  relationship: yup.string(),
  email: yup.string(),
  phone: yup.string(),
  company: yup.string(),
  position: yup.string(),
});
const referencesSchema = yup.array().of(singleReferenceSchema);

// Socials Schema
export const singleSocialSchema = yup.object().shape({
  platform: yup.string(),
  link: yup.string(),
});
const socialsSchema = yup.array().of(singleSocialSchema);

// Master Schema
const resumeSchema = yup.object().shape({
  contact: personalInformationSchema.optional(),
  skills: skillsSchema.optional(),
  education: educationSchema.optional(),
  experience: experienceSchema.optional(),
  projects: projectsSchema.optional(),
  certifications: certificationsSchema.nullable(),
  languages: languagesSchema.nullable(),
  volunteerExperience: volunteerExperienceSchema.nullable(),
  publications: publicationsSchema.nullable(),
  awards: awardsSchema.nullable(),
  hobbies: hobbiesAndInterestsSchema.nullable(),
  references: referencesSchema.nullable(),
  socials: socialsSchema.nullable(),
});

export default resumeSchema;
export type ResumeType = yup.InferType<typeof resumeSchema>;
