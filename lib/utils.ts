import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Utility function to check if a component should render based on isRequired and data availability
export function shouldRenderComponent(
  isRequired: boolean,
  data: unknown
): boolean {
  if (!isRequired) return false;
  if (!data) return false;

  // Check if data has any meaningful content
  if (typeof data === "string") return data.trim().length > 0;
  if (Array.isArray(data)) return data.length > 0;
  if (typeof data === "object") {
    // Check if object has any non-empty properties
    return Object.values(data).some((value) => {
      if (typeof value === "string") return value.trim().length > 0;
      if (Array.isArray(value)) return value.length > 0;
      if (typeof value === "object" && value !== null)
        return Object.keys(value).length > 0;
      return Boolean(value);
    });
  }

  return Boolean(data);
}

// Utility function to check if contact form should be shown
export function shouldShowContactForm(
  showForm: boolean,
  contactData:
    | { email?: string; phone?: string; location?: string }
    | null
    | undefined
): boolean {
  if (!showForm) return false;

  // Check if at least one contact method is available
  const hasContactMethods =
    contactData?.email || contactData?.phone || contactData?.location;
  return Boolean(hasContactMethods);
}
