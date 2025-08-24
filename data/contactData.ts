export const contactData = {
  isRequired: true,
  title: "Let's Work Together",
  subtitle:
    "Ready to bring your vision to life? Let's discuss your project and create something amazing together.",
  showForm: true,
  form: {
    fields: {
      name: {
        label: "Full Name",
        placeholder: "Enter your full name",
        required: true,
      },
      email: {
        label: "Email Address",
        placeholder: "Enter your email address",
        required: true,
      },
      message: {
        label: "Message",
        placeholder: "Tell me about your project or inquiry...",
        required: true,
      },
    },
    submitText: "Send Message",
    successMessage:
      "Thank you for your message! I'll get back to you within 24 hours.",
  },
  contact: {
    email: "hello@alexjohnson.design",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    availability: "Available for new projects",
  },
  social: [
    { name: "LinkedIn", url: "#", icon: "linkedin" },
    { name: "Twitter", url: "#", icon: "twitter" },
    { name: "Dribbble", url: "#", icon: "dribbble" },
    { name: "GitHub", url: "#", icon: "github" },
  ],
};
