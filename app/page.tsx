import Link from "next/link";
import { FeaturedWork } from "@/components/featured-work";
import { NightSky } from "@/components/night-sky";
import { StructuredData } from "@/components/structured-data";
import { getAllBlogPosts, getProjects } from "@/lib/content";
import { featuredWork, selectedWritingSlugs } from "@/lib/home-content";
import { createMetadata, siteConfig } from "@/lib/site";

export const metadata = createMetadata({
  title: `${siteConfig.name} | ${siteConfig.title}`,
  description: siteConfig.summary,
  path: "/"
});

export default function HomePage() {
  const projects = getProjects();
  const featured = featuredWork.flatMap(item => {
    const project = projects.find(project => project.slug === item.slug);
    return project ? [{ ...item, project }] : [];
  });
  const moreProjects = projects.filter(project => !featuredWork.some(item => item.slug === project.slug));
  const posts = getAllBlogPosts();
  const writing = selectedWritingSlugs.flatMap(slug => {
    const post = posts.find(post => post.slug === slug);
    return post ? [post] : [];
  });

  return (
    <>
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "Person",
        name: siteConfig.name,
        jobTitle: siteConfig.title,
        worksFor: { "@type": "Organization", name: "YipitData", url: "https://www.yipitdata.com/" },
        description: siteConfig.summary,
        url: siteConfig.siteUrl,
        sameAs: siteConfig.socials.map(item => item.href)
      }} />

      <section className="home-intro" aria-labelledby="intro-title">
        <div className="container intro-grid">
          <div className="intro-copy">
            <p className="intro-location">{siteConfig.location}</p>
            <h1 id="intro-title">{siteConfig.name}</h1>
            <p className="intro-role">{siteConfig.title} at <span className="company-name--yipitdata">YipitData</span>.</p>
            <p className="intro-description">Previously at PhonePe, I built internal tools for provisioning, vulnerability patching, and database monitoring.</p>
            <div className="intro-actions">
              <a className="button" href="#work">View projects</a>
              <Link className="text-link" href={siteConfig.resumeHref}>View resume</Link>
            </div>
          </div>
          <figure className="intro-illustration">
            <div className="hero-scene"><NightSky /></div>
          </figure>
        </div>
      </section>

      <section className="home-section work-section" id="work" aria-labelledby="work-title">
        <div className="container">
          <div className="editorial-heading">
            <div><p className="section-label">Projects</p><h2 id="work-title">Selected work</h2></div>
            <Link className="text-link" href="/projects">All projects</Link>
          </div>
          <div className="featured-work-list">
            {featured.map(item => <FeaturedWork key={item.slug} {...item} />)}
          </div>
          <div className="compact-work-grid">
            {moreProjects.map(project => (
              <article className="compact-work" key={project.slug}>
                <div className="compact-work-heading">
                  <h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3>
                  <span className="work-category">{project.category}</span>
                </div>
                <p>{project.excerpt}</p>
                <div className="work-actions">
                  {project.demoUrl && <a className="text-link" href={project.demoUrl}>Try demo</a>}
                  <Link className="subtle-link" href={`/projects/${project.slug}`}>Project details</Link>
                  <a className="subtle-link" href={project.githubUrl} target="_blank" rel="noreferrer">Source</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section" id="experience" aria-labelledby="experience-title">
        <div className="container section-columns">
          <div><p className="section-label">Background</p><h2 id="experience-title">Experience</h2></div>
          <div>
            <ol className="experience-list">
              <li>
                <div><h3><span className="company-name--yipitdata">YipitData</span></h3><p>{siteConfig.title}</p></div>
                <span className="experience-period">Current</span>
              </li>
            </ol>
            <p className="earlier-experience"><span>Earlier</span> PhonePe · Kloud9 · Tekion · MetricStream</p>
          </div>
        </div>
      </section>

      <section className="home-section" aria-labelledby="writing-title">
        <div className="container section-columns">
          <div><p className="section-label">Writing</p><h2 id="writing-title">Selected articles</h2><Link className="text-link section-more" href="/blog">All writing</Link></div>
          <div className="writing-list">
            {writing.map(post => (
              <article className="writing-item" key={post.slug}>
                <p className="writing-meta">{post.externalUrl ? "PhonePe Tech Blog" : "On this site"}</p>
                <h3><a href={post.externalUrl || `/blog/${post.slug}`} target={post.externalUrl ? "_blank" : undefined} rel={post.externalUrl ? "noreferrer" : undefined}>{post.title}</a></h3>
                <p>{post.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section" aria-labelledby="personal-title">
        <div className="container section-columns">
          <div><p className="section-label">Personal</p><h2 id="personal-title">Outside work</h2></div>
          <div className="personal-copy">
            <p>I&apos;m from Patratu, Jharkhand, and live in Bengaluru. I studied Information Science and Engineering at Dayananda Sagar College of Engineering.</p>
            <p>I started contributing to open source through GLUG-DSCE, my college&apos;s Linux User Group. I also volunteer, play football and cricket, follow Manchester United, and quiz on Tuesdays.</p>
          </div>
        </div>
      </section>

    </>
  );
}
