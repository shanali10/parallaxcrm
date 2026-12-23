import { services } from "@/lib/services";
import { specialties } from "@/lib/specialties";

export const serviceLinks = services.map((s) => ({ label: s.title, href: `/${s.slug}` }));

export const specialtyLinks = specialties.map((s) => ({
  label: s.name,
  href: `/${s.slug}`,
}));
