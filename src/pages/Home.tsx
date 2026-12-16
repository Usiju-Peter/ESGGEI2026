import {
  BookOpen,
  Check,
  HandHeart,
  Handshake,
  Leaf,
  Users,
  Heart,
  MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  projectsData,
  galleryImages,
  teamData,
  partnerOptionsData,
} from "../data";
import { blogPosts } from "../blogData";
import { useSEO } from "../lib/seo";
import "./premium-home.css";

const metrics = [
  [projectsData.length, "Programme priorities", "/projects"],
  [teamData.length, "Leadership profiles", "/team"],
  [galleryImages.length, "Field photographs", "/gallery"],
  [partnerOptionsData.length, "Ways to partner", "/partner#partnership"],
] as const;
const principles = [
  {
    icon: Users,
    title: "Community first",
    text: "We start by listening to what families need and what they already have to build on.",
  },
  {
    icon: BookOpen,
    title: "Open reporting",
    text: "Our reports and field photographs show what happened, where we worked and who took part.",
  },
  {
    icon: Leaf,
    title: "Lasting skills",
    text: "Learning to read or grow a crop gives people skills they can use and share for years.",
  },
];
const support = [
  {
    icon: Handshake,
    title: "Discuss a partnership",
    text: "Funding, expertise or in-kind support.",
    hash: "partnership",
  },
  {
    icon: Users,
    title: "Volunteer your time",
    text: "Share your skills, location and availability.",
    hash: "volunteer",
  },
  {
    icon: HandHeart,
    title: "Support our work",
    text: "Help provide seeds and learning kits.",
    hash: "support",
  },
];

function Photo({ name }: { name: string }) {
  return (
    <span className="ngo-photo">
      <img loading="lazy" src={"/images/editorial/" + name + ".webp"} alt="" />
    </span>
  );
}

export default function Home() {
  useSEO("/");
  const post = blogPosts[0];
  const stories = [
    ["Our journal", post.title, "/blog/" + post.slug, "desk"],
    [
      "27 June 2026",
      "Integrated Agriculture & Medical Outreach in Guruku Gbayi",
      "/projects/guruku-gbayi-outreach",
      "plant",
    ],
    [
      "Field gallery",
      "A day with the community in Karu, Nasarawa State",
      "/gallery",
      "study",
    ],
  ];
  return (
    <div className="ngo">
      <section className="welcome">
        <div className="n-wrap n-split">
          <div className="welcome-text">
            <span className="n-label">
              EarthSprings Global Grace Empowerment Initiative
            </span>
            <h1>
              Empowering lives.
              <br />
              Restoring hope
              <br />
              <em>across Nigeria.</em>
            </h1>
            <p>
              We work with communities to help children return to school,
              support women and young farmers, and protect girls’ rights.
            </p>
            <div className="n-buttons">
              <Link className="n-btn" to="/partner#support">
                Support Our Mission
              </Link>
              <Link className="n-btn outline-btn" to="/projects">
                Explore Our Work
              </Link>
            </div>
            <Link className="faces" to="/team">
              <span>
                {teamData.map((person) => (
                  <img key={person.image} src={person.image} alt="" />
                ))}
              </span>
              <span>
                <b>Meet our team</b>People behind ESGGEI
              </span>
            </Link>
          </div>
          <figure className="welcome-photo">
            <img
              src="/images/editorial/smiles.webp"
              alt="Smiling children reaching towards the camera"
              fetchPriority="high"
            />
            <span className="country">
              <MapPin size={15} /> Nigeria
            </span>
            <Link className="fact" to="/projects">
              <HandHeart />
              <span>
                <b>{projectsData.length}</b>Programme priorities
              </span>
            </Link>
          </figure>
        </div>
      </section>
      <section className="n-wrap n-block">
        <header data-reveal>
          <span className="n-label">Our work</span>
          <h2>ESGGEI at a glance</h2>
        </header>
        <div className="metrics">
          {metrics.map(([count, title, url]) => (
            <Link key={title} to={url} data-reveal>
              <strong>{count}</strong>
              {title}
            </Link>
          ))}
        </div>
      </section>
      <section className="tint">
        <div className="n-wrap n-block n-split">
          <figure data-reveal>
            <Photo name="seed" />
          </figure>
          <div data-reveal>
            <span className="n-label">About ESGGEI</span>
            <h2>
              Progress begins <em>with people.</em>
            </h2>
            <p>
              EarthSprings Global Grace Empowerment Initiative works with
              communities in Nigeria to connect education, sustainable
              agriculture and social support.
            </p>
            <ul>
              {[
                "School sponsorships and literacy",
                "Agricultural training for women and young people",
                "Advocacy and protection for girls",
              ].map((item) => (
                <li key={item}>
                  <Check />
                  {item}
                </li>
              ))}
            </ul>
            <Link className="n-btn" to="/about">
              More About Us
            </Link>
          </div>
        </div>
      </section>
      <section className="n-wrap n-block">
        <header data-reveal>
          <span className="n-label">Our programmes</span>
          <h2>Our key causes</h2>
          <p>
            Explore our priorities and contact the team to confirm current
            activities.
          </p>
        </header>
        <div className="n-grid causes">
          {projectsData.map((project, i) => (
            <Link
              className="n-card"
              key={project.id}
              to={project.href}
              data-reveal
            >
              <Photo name={["learning", "harvest", "student"][i]} />
              <div>
                <small>{["Education", "Agriculture", "Advocacy"][i]}</small>
                <h3>{project.title}</h3>
                <p>{project.shortDescription}</p>
                <b>Explore programme</b>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="forest">
        <div className="n-wrap n-block n-split">
          <figure className="mosaic" data-reveal>
            <Photo name="community" />
            <Photo name="harvest" />
            <Photo name="field" />
          </figure>
          <div data-reveal>
            <span className="n-label">Volunteer with us</span>
            <h2>Share your skills with a community.</h2>
            <p>
              Tell us what you enjoy doing, where you live and how much time you
              can give. We’ll discuss where you could help.
            </p>
            <ul>
              {[
                "Learning support",
                "Community outreach",
                "Agriculture",
                "Advocacy",
              ].map((item) => (
                <li key={item}>
                  <Check />
                  {item}
                </li>
              ))}
            </ul>
            <Link className="n-btn" to="/partner#volunteer">
              Become a Volunteer
            </Link>
          </div>
        </div>
      </section>
      <section className="n-wrap n-block">
        <header data-reveal>
          <span className="n-label">Why ESGGEI</span>
          <h2>How we work</h2>
        </header>
        <div className="n-grid">
          {principles.map((item) => (
            <article className="n-card" key={item.title} data-reveal>
              <div>
                <item.icon />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="tint">
        <div className="n-wrap n-block n-split">
          <figure data-reveal>
            <Photo name="children" />
          </figure>
          <div data-reveal>
            <span className="n-label">Our vision</span>
            <h2>
              Every child learns.
              <br /> Every woman <em>thrives.</em>
            </h2>
            <p>
              Our vision is a society where every child learns, every woman
              thrives, and every vulnerable life is empowered to reach its full
              potential.
            </p>
            <Link className="n-btn" to="/about#vision-mission">
              Our Mission and Vision
            </Link>
          </div>
        </div>
      </section>
      <section className="n-wrap n-block">
        <header data-reveal>
          <span className="n-label">From EarthSprings</span>
          <h2>Stories and insights</h2>
        </header>
        <div className="n-grid stories">
          {stories.map(([tag, title, url, img]) => (
            <Link className="n-card" key={url} to={url} data-reveal>
              <Photo name={img} />
              <div>
                <small>{tag}</small>
                <h3>{title}</h3>
                <b>{url === "/gallery" ? "View gallery" : "Read more"}</b>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="tint">
        <div className="n-wrap n-block n-split">
          <div data-reveal>
            <span className="n-label">Get involved</span>
            <h2>
              Help a family take <em>the next step.</em>
            </h2>
            <p>
              A learning kit can help a child return to school. Seeds and
              practical training can help a family grow food. Talk to our team
              about what’s needed now.
            </p>
          </div>
          <div className="n-support">
            {support.map((item) => (
              <Link key={item.hash} data-reveal to={"/partner#" + item.hash}>
                <item.icon />
                <span>
                  <b>{item.title}</b>
                  {item.text}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="forest">
        <header className="n-wrap n-block" data-reveal>
          <Heart />
          <h2>Let’s work together.</h2>
          <Link className="n-btn" to="/partner">
            Contact Our Team
          </Link>
        </header>
      </section>
    </div>
  );
}
