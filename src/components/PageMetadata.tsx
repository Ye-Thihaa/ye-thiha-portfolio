import { Helmet } from "react-helmet-async";
import { site } from "@/data/site";

export default function PageMetadata({ title, description, path, image }: { title: string; description: string; path: string; image: string }) {
  return <Helmet><title>{title} | {site.name}</title><meta name="description" content={description} /><link rel="canonical" href={`${site.url}${path}`} /><meta property="og:title" content={`${title} | ${site.name}`} /><meta property="og:description" content={description} /><meta property="og:url" content={`${site.url}${path}`} /><meta property="og:type" content="website" /><meta property="og:image" content={`${site.url}${image}`} /><meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" /><meta property="og:image:alt" content={`${title} — ${site.name}`} /><meta name="twitter:card" content="summary_large_image" /><meta name="twitter:title" content={`${title} | ${site.name}`} /><meta name="twitter:description" content={description} /><meta name="twitter:image" content={`${site.url}${image}`} /></Helmet>;
}
