import {
  ActionLink,
  CallToAction,
  ProjectFeature,
  SectionHeading,
} from "../components/UI";
import { projectsData } from "../data";
import { useSEO } from "../lib/seo";
export default function Projects() {
  useSEO("/projects");
  return (
    <>
      <header className="opening projects-cover">
        <div className="n-wrap">
          <div>
            <p className="eyebrow">Our projects</p>
            <h1>
              From classrooms <em>to farmland.</em>
            </h1>
            <p>
              Explore our work with children, women and young farmers, or read
              about the outreach in Guruku Gbayi.
            </p>
            <a className="n-jump" href="#outreach">
              Featured outreach
            </a>
          </div>
          <nav className="project-panels" aria-label="Programme priorities">
            {projectsData.map((project, i) => (
              <a key={project.id} href={"#" + project.id}>
                <img
                  src={
                    "/images/editorial/" +
                    ["learning", "harvest", "student"][i] +
                    ".webp"
                  }
                  alt=""
                />
                <span>{["Education", "Agriculture", "Gender equity"][i]}</span>
              </a>
            ))}
          </nav>
        </div>
      </header>
      <section
        id="outreach"
        className="section section-white projects-feature-section"
      >
        <div className="site-container">
          <ProjectFeature />
        </div>
      </section>
      <section className="section programme-directory">
        <div className="site-container">
          <SectionHeading eyebrow="Areas of focus" title="Programme priorities">
            <p>
              These areas guide the next stages of our work. Contact the team to
              ask about current activities or discuss a partnership.
            </p>
          </SectionHeading>

          <div className="programme-entries">
            {projectsData.map((programme, index) => {
              return (
                <article
                  id={programme.id}
                  key={programme.id}
                  className="programme-detail"
                >
                  <div>
                    <img
                      className="programme-art"
                      loading="lazy"
                      src={`/images/editorial/${["learning", "harvest", "student"][index]}.webp`}
                      alt=""
                      width="480"
                      height="280"
                    />

                    <h3 className="card-title">{programme.title}</h3>
                    <p className="mt-3 text-muted">{programme.description}</p>
                    <ActionLink to="/partner" variant="text" className="mt-3">
                      Support this programme
                    </ActionLink>
                  </div>
                  <div>
                    <h4 className="font-sans text-base font-semibold">
                      Key activities
                    </h4>
                    <ul className="mt-3 space-y-2 text-muted">
                      {programme.keyActivities.map((activity) => (
                        <li key={activity}>{activity}</li>
                      ))}
                    </ul>
                    <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                      <div>
                        <dt className="text-sm font-semibold text-primary">
                          Who it supports
                        </dt>
                        <dd className="mt-1 text-sm text-muted">
                          {programme.supports}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-sm font-semibold text-primary">
                          Desired impact
                        </dt>
                        <dd className="mt-1 text-sm text-muted">
                          {programme.expectedImpact}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <CallToAction title="Support practical community programmes." />
    </>
  );
}
