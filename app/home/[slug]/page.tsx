import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Home from "@/components/home/Home";
import { PROJECTS } from "@/lib/content";

/* Direct link to a project: the home page with that popup open */
type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => PROJECTS.map(p => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params, p = PROJECTS.find(q => q.slug === slug);
  return p ? { title: `${p.title} — Polina Vlasova` } : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!PROJECTS.some(p => p.slug === slug)) notFound();
  return <Home />;
}
