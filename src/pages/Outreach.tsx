import ArticleShare from "../components/ArticleShare";
import { Link } from "react-router-dom";
import { featuredProject } from "../data";
import { useSEO } from "../lib/seo";
export default function Outreach() {
  useSEO("/projects/guruku-gbayi-outreach");
  return (
    <article className="section section-white editorial-article outreach-article">
      <div className="site-container">
        <div className="reading-width">
          <header className="opening report-cover">
            <p className="eyebrow">Community outreach, Nasarawa State</p>
            <h1 className="page-title">
              Integrated Agriculture &amp; Medical Outreach in Guruku Gbayi
            </h1>
            <dl className="my-6 grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="font-semibold">Outreach date</dt>
                <dd>
                  <time dateTime="2026-06-27">{featuredProject.date}</time>
                </dd>
              </div>
              <div>
                <dt className="font-semibold">Location</dt>
                <dd>{featuredProject.location}</dd>
              </div>
            </dl>
          </header>
          <p className="text-lg leading-relaxed">
            EarthSprings Global Grace Empowerment Initiative brought community
            members, volunteers and health workers together in Guruku Gbayi for
            an integrated agriculture and medical outreach. Registration, health
            screening, care and support formed part of the community gathering.
          </p>
          <h2 className="section-title mt-8">
            Activities documented in the outreach gallery
          </h2>
          <p className="mt-4 leading-relaxed">
            The photographs show registration and consultation, blood-pressure
            checks, preparation of health supplies, and meetings between the
            outreach team and community representatives. They provide a visual
            record of participation and activities.
          </p>
          <h2 className="section-title mt-8">
            Connecting community needs and practical support
          </h2>
          <p className="mt-4 leading-relaxed">
            The outreach brings together two parts of ESGGEI’s work: sustainable
            livelihoods and community support. Explore the organisation’s
            programme priorities to understand how education, agriculture and
            gender advocacy connect to its wider mission.
          </p>
          <p className="mt-4 leading-relaxed">
            For questions about this outreach, current activities or
            opportunities to collaborate, contact the ESGGEI team. Programme
            availability and partnership arrangements should be confirmed
            directly.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              className="font-semibold text-primary underline underline-offset-4"
              to="/gallery"
            >
              View the full outreach gallery
            </Link>
            <Link
              className="font-semibold text-primary underline underline-offset-4"
              to="/projects"
            >
              Explore programme priorities
            </Link>
            <Link
              className="font-semibold text-primary underline underline-offset-4"
              to="/partner"
            >
              Discuss a partnership
            </Link>
          </div>
          <ArticleShare
            title={featuredProject.title}
            path="/projects/guruku-gbayi-outreach"
          />
          <p className="mt-8 text-sm text-muted">
            Published by EarthSprings Global Grace Empowerment Initiative.
          </p>
        </div>
      </div>
    </article>
  );
}
