import TeamGrid from "../components/TeamGrid";
import { CallToAction } from "../components/UI";
import { useSEO } from "../lib/seo";
export default function Team() {
  useSEO("/team");
  return (
    <>
      <header className="opening team-cover">
        <div className="n-wrap">
          <div>
            <p className="eyebrow">Our team</p>
            <h1>
              The people behind <em>ESGGEI.</em>
            </h1>
          </div>
          <p>
            Meet the people guiding our work in education, livelihoods and
            community development.
          </p>
        </div>
      </header>
      <section className="section section-white leadership-section">
        <div className="site-container">
          <h2 className="sr-only">Our core leadership team</h2>
          <TeamGrid summaries />
        </div>
      </section>
      <CallToAction
        title="Work with our team."
        text="Connect with our leaders and volunteers to discuss community projects, education and sustainable development."
      />
    </>
  );
}
