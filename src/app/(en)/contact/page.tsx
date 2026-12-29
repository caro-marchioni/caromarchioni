import ContactView from "@/app/contact-view";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(
  "en",
  "/contact",
  "Contact",
  "Tell me about your business and explore how we can work together."
);

export default function ContactPage() {
  return <ContactView locale="en" />;
}
