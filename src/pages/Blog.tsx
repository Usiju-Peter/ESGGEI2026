import { Link } from "react-router-dom";
import { blogPosts, formatPublishedDate, getReadingTime } from "../blogData";

import { ActionLink } from "../components/UI";
import { useSEO } from "../lib/seo";
export default function Blog() {
  const post = blogPosts[0];
  useSEO("/blog");
  return (
    <>
      <header className="opening journal-cover-title n-wrap">
        <p className="eyebrow">ESGGEI blog</p>
        <h1>
          The EarthSprings <em>Journal</em>
        </h1>
        <p>
          Stories and reflections from our work and the communities we serve.
        </p>
      </header>
      <section className="section section-white journal-lead">
        <div className="site-container">
          <article className="project-feature journal-feature">
            <Link to={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}>
              <img
                src={post.heroImage}
                alt={post.heroAlt}
                width={post.heroWidth}
                height={post.heroHeight}
                loading="eager"
                className="journal-cover"
              />
            </Link>
            <div className="project-feature-copy">
              <p className="eyebrow">{post.category}</p>
              <h2 className="section-title">
                <Link to={`/blog/${post.slug}`} className="hover:underline">
                  {post.title}
                </Link>
              </h2>
              <p>{post.excerpt}</p>
              <p className="text-sm">
                {getReadingTime(post)} min read, published{" "}
                <time dateTime={post.publishedDate}>
                  {formatPublishedDate(post.publishedDate)}
                </time>
              </p>
              <ActionLink to={`/blog/${post.slug}`} variant="text">
                Read article
              </ActionLink>
            </div>
          </article>
          <p className="mt-8 text-muted">
            More stories from our work and communities will be shared here.
          </p>
        </div>
      </section>
    </>
  );
}
