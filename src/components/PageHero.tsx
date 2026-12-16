import DocumentaryImage from "./DocumentaryImage";
import { useLocation } from "react-router-dom";

const photos: Record<string, string> = {
  "/about": "18", "/blog": "27", "/team": "29",
  "/partner": "12", "/gallery": "03", "/projects": "13",
};

interface PageHeroProps {
  badge?: string;
  title: string;
  subtitle: string;
}
/** Shared editorial introduction; each page's content supplies its own composition. */
export default function PageHero({
  badge = "EarthSprings / ESGGEI",
  title,
  subtitle,
}: PageHeroProps) {
  const photo = photos[useLocation().pathname];
  return (
    <section className={photo ? "page-intro field-intro" : "page-intro"}>
      {photo && <DocumentaryImage src={`/images/gallery/outreach-${photo}.webp`} alt="" fetchPriority="high" />}
      <div className="site-container intro-layout">
        <div>
          <p className="eyebrow">{badge}</p>
          <h1 className="page-title">{title}</h1>
        </div>
        <p className="intro-summary">{subtitle}</p>
      </div>
    </section>
  );
}
