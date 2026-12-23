import ExperienceView from "@/app/experience-view";
import { getResume } from "@/lib/i18n";
import { pageMetadata } from "@/lib/page-metadata";
import { notFound } from "next/navigation";

const locale = "es" as const;
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return getResume(locale).experience.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = getResume(locale).experience.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return pageMetadata(locale, `/experience/${slug}`, `${item.role} · ${item.company}`, item.details);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <ExperienceView locale={locale} slug={slug} />;
}
