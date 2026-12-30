import { ArrowIcon } from "@/components/ArrowIcon";
import { SectionLink } from "@/app/section-link";
import { copy, getResume, type Locale } from "@/lib/i18n";

type GalleryFooterProps = {
  locale: Locale;
  secondaryText?: string;
};

export function GalleryFooter({ locale, secondaryText }: GalleryFooterProps) {
  const t = copy[locale];
  const resume = getResume(locale);

  return (
    <footer className="gallery-footer">
      <span>&copy; {new Date().getFullYear()} {resume.name}</span>

      {secondaryText && <span>{secondaryText}</span>}

      <div className="gallery-footer-links">

        <SectionLink href="#top" className="footer-top-link">
          {t.backTop} <ArrowIcon direction="up" />
        </SectionLink>
      </div>
    </footer>
  );
}
