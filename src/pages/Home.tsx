import { Eye, Handshake, HandHeart, Users } from "lucide-react";
import Emblem from "../components/Emblem";
import { Link } from "react-router-dom";

import { projectsData } from "../data";
import { blogPosts, formatPublishedDate } from "../blogData";
import { useSEO } from "../lib/seo";
import "./premium-home.css";

function Action({
  to,
  children,
  secondary = false,
}: {
  to: string;
  children: React.ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link
      className={`p-action ${secondary ? "p-action-secondary" : ""}`}
      to={to}
    >
      {children}
    </Link>
  );
}
export default function Home() {
  useSEO("/");
  const post = blogPosts[0];
  return (
    <div className="premium-home">
      <section className="p-hero p-wrap">
        <div className="p-hero-copy">
          <p className="p-kicker">EarthSprings Global Grace Empowerment Initiative</p>
          <h1>
            Empowering lives.
            <br />
            <span>Restoring hope.</span>
          </h1>
          <p className="p-lead">
            We work with communities in Nigeria to help children return to school, support women and young farmers, and protect girls’ rights.
          </p>
          <div className="p-actions">
            <Action to="/projects">Explore Our Work</Action>
            <Action to="/partner" secondary>
              Partner With Us
            </Action>
          </div>
        </div>
        <Emblem />
      </section>
      <section className="p-section p-wrap p-about">
        <p className="p-kicker">Who we are</p>
        <div data-reveal>
          <h2>
            Progress begins
            <br />
            with <em>people.</em>
          </h2>
          <p className="p-intro">
            EarthSprings Global Grace Empowerment Initiative (ESGGEI) connects education,
            sustainable agriculture, literacy, advocacy and social support for
            vulnerable communities.
          </p>
          <p>
            We listen to local priorities, resources and gaps, then work with
            communities on practical responses. Because education, livelihoods
            and inclusion are connected, our support is connected too.
          </p>
          <Link className="p-link" to="/about">
            Meet EarthSprings
          </Link>
        </div>
        <figure data-reveal>
          <img src="/images/editorial/field.webp" loading="lazy" alt="A farmer working in a rice paddy" width="1280" height="1920" />
          <img src="/images/editorial/study.webp" loading="lazy" alt="Two people studying together at a laptop" width="1280" height="853" />
        </figure>
      </section>
      <section className="p-focus p-section">
        <div className="p-wrap">
          <div className="p-section-heading" data-reveal>
            <p className="p-kicker">Our programme priorities</p>
            <h2>
              Different pathways.
              <br />
              <em>One shared purpose.</em>
            </h2>
            <p>
              Education, livelihoods and inclusion guide the next stages of our
              work. Contact the team to confirm current activities.
            </p>
          </div>
          <div className="p-programmes">
            {projectsData.map((p, i) => {

              return (
                <Link className="p-programme" key={p.id} to={p.href} aria-label={`Explore ${p.title}`} data-reveal>

                  <span className="programme-frame"><img loading="lazy" className="programme-art" src={`/images/editorial/${["learning","harvest","student"][i]}.webp`} alt="" width="480" height="280" /></span>
                  <div>
                    <div className="programme-meta" aria-hidden="true">
                      <p.icon size={20} /> <span>0{i+1}</span>
                    </div>
                    <h3>{p.title}</h3>
                    <p>{p.shortDescription}</p>
                  </div>
                  <span className="programme-more">Explore programme <Eye size={16} aria-hidden="true" /></span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <section className="volunteer-band">
        <div className="p-wrap">
          <div data-reveal>
            <p className="p-kicker">Volunteer with EarthSprings</p>
            <h2>What could you <em>share?</em></h2>
            <p>Maybe you can help a child practise reading, share growing techniques with young farmers or lend a hand at an outreach event. Tell us what you enjoy doing and when you’re available.</p>
            <Action to="/partner#volunteer">Get involved</Action>
          </div>
          <figure data-reveal>
            <img src="/images/editorial/plant.webp" width="1280" height="853" loading="lazy" alt="Hands planting a seedling in the soil" />
          </figure>
        </div>
      </section>
      <section className="p-section p-wrap p-story" data-reveal>
        <Link className="date-print" to="/projects/guruku-gbayi-outreach" aria-label="Guruku Gbayi outreach report, 27 June 2026">
          <span>Guruku Gbayi</span><strong>27</strong><span>June 2026</span>
        </Link>
        <div className="p-story-copy">
          <p className="p-kicker">In the field</p>
          <p className="p-date">
            <time dateTime="2026-06-27">27 June 2026</time> · Nasarawa State
          </p>
          <h2>
            Showing up.
            <br />
            <em>Working together.</em>
          </h2>
          <h3>Integrated Agriculture & Medical Outreach</h3>
          <p>
            Community members, volunteers and health workers came together in
            Guruku Gbayi for registration, screening, care and support.
          </p>
          <p className="p-place">
            Guruku Gbayi Community, Karu LGA, Nasarawa State
          </p>
          <Action to="/projects/guruku-gbayi-outreach">
            Read the outreach report
          </Action>
          <Link className="p-link" to="/gallery">
            See the moments behind the work{" "}
          </Link>
        </div>
      </section>
      <section className="p-belief p-section">
        <div className="p-wrap" data-reveal>
          <p className="p-kicker">People first. Purpose in action.</p>
          <h2>
            Every child learns.
            <br />
            Every woman thrives.
            <br />
            <span>Every life has possibility.</span>
          </h2>
          <p>
            Our vision is a society where every child learns, every woman
            thrives, and every vulnerable life is empowered to reach its full
            potential.
          </p>
          <Link className="p-link" to="/about#vision-mission">
            Our mission and vision
          </Link>
        </div>
      </section>
      <section className="p-section p-wrap p-journal" data-reveal>
        <div>
          <p className="p-kicker">From EarthSprings</p>
          <h2>
            The purpose
            <br />
            behind <em>the work.</em>
          </h2>
          <Link className="p-link" to="/blog">
            Explore our journal
          </Link>
        </div>
        <article>
          <Link
            className="p-journal-image"
            to={`/blog/${post.slug}`}
            aria-label={`Read ${post.title}`}
          >
            <img
              src={post.heroImage}
              width={post.heroWidth}
              height={post.heroHeight}
              alt={post.heroAlt}
              loading="lazy"
            />
          </Link>
          <p className="p-date">
            {post.category} ·{" "}
            <time dateTime={post.publishedDate}>
              {formatPublishedDate(post.publishedDate)}
            </time>
          </p>
          <h3>
            <Link to={`/blog/${post.slug}`}>{post.title}</Link>
          </h3>
          <p>{post.excerpt}</p>
          <Link className="p-link" to={`/blog/${post.slug}`}>
            Read the story
          </Link>
        </article>
      </section>
      <section className="p-involve p-section">
        <div className="p-wrap" data-reveal>
          <p className="p-kicker">The next chapter needs people.</p>
          <h2>
            Bring your purpose.
            <br />
            <em>Build possibility.</em>
          </h2>
          <p>
            Practical support. Shared possibilities. A future shaped with communities.
          </p>
          <div className="p-involve-links">
            {[
              [
                "Discuss a partnership",
                "Funding, expertise or in-kind support.",
                "/partner#partnership",
              ],
              [
                "Enquire about volunteering",
                "Share your skills, location and availability.",
                "/partner#volunteer",
              ],
              [
                "Support our work",
                "Help provide seeds, learning kits and community outreach.",
                "/partner#support",
              ],
            ].map(([title, text, destination], i) => {
              const Icon = [Handshake, Users, HandHeart][i];
              return (
              <Link key={title} to={destination}>
                <span className="service-meta" aria-hidden="true"><Icon /><span>0{i+1}</span></span>
                <span>
                  <strong>{title}</strong>
                  <small>{text}</small>
                </span>
              </Link>
            );})}
          </div>
        </div>
      </section>
    </div>
  );
}
