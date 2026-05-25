import { resume } from "@/lib/resume";

export function SiteFooter() {
  return (
    <footer className="gallery-footer">
      <span>&copy; {new Date().getFullYear()} {resume.name}</span>
      <span>caromarchioni</span>
    </footer>
  );
}
