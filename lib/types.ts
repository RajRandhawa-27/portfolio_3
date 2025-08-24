// Hero Section Types
export interface HeroData {
  isRequired: boolean;
  name: string;
  subtitle: string;
  description: string;
  availability: {
    status: string;
    isAvailable: boolean;
  };
  cta: {
    primary: string;
    secondary: string;
  };
  videoPlaceholders: string[];
}

// About Section Types
export interface AboutData {
  isRequired: boolean;
  profileImage: string;
  mainStat: {
    number: string;
    label: string;
  };
  description: string;
  additionalInfo: string;
  testimonials: Testimonial[];
}

// Testimonials Types
export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

export interface TestimonialsData {
  isRequired: boolean;
  title: string;
  subtitle: string;
  testimonials: Testimonial[];
}

// Skills Section Types
export interface Skill {
  name: string;
  percentage: number;
}

export interface Technology {
  name: string;
}

export interface WorkExperience {
  position: string;
  company: string;
  period: string;
  description: string;
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  description: string;
}

export interface SkillsData {
  isRequired: boolean;
  title: string;
  subtitle: string;
  skills: Skill[];
  technologies: Technology[];
  workExperience: WorkExperience[];
  education: Education[];
}

// Projects Section Types
export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
  year: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
}

export interface ProjectsData {
  isRequired: boolean;
  title: string;
  subtitle: string;
  categories: string[];
  projects: Project[];
}

// FAQ Section Types
export interface FAQ {
  question: string;
  answer: string;
}

export interface FAQData {
  isRequired: boolean;
  title: string;
  subtitle: string;
  faqs: FAQ[];
}

// Contact Section Types
export interface FormField {
  label: string;
  placeholder: string;
  required: boolean;
  options?: string[];
}

export interface FormFields {
  name: FormField;
  email: FormField;
  message: FormField;
}

export interface Form {
  fields: FormFields;
  submitText: string;
  successMessage: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  availability: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface ContactData {
  isRequired: boolean;
  title: string;
  subtitle: string;
  showForm: boolean;
  form: Form;
  contact: ContactInfo;
  social: SocialLink[];
}

