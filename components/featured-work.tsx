import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/types";

type FeaturedWorkProps = {
  project: Project;
  preview: string;
  previewWidth: number;
  previewHeight: number;
  previewAlt: string;
  caption: string;
  decision: string;
};

export function FeaturedWork({ project, preview, previewWidth, previewHeight, previewAlt, caption, decision }: FeaturedWorkProps) {
  return (
    <article className="featured-work">
      <figure className="work-preview">
        <Image src={preview} width={previewWidth} height={previewHeight} alt={previewAlt} sizes="(max-width: 820px) 100vw, 50vw" unoptimized />
        <figcaption>{caption}</figcaption>
      </figure>
      <div className="work-copy">
        <p className="work-category">{project.category}</p>
        <h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3>
        <p className="work-description">{project.excerpt}</p>
        <p className="work-decision">{decision}</p>
        <div className="work-actions">
          {project.demoUrl && <a className="button" href={project.demoUrl}>Try demo</a>}
          <Link className="text-link" href={`/projects/${project.slug}`}>Case study</Link>
          <a className="subtle-link" href={project.githubUrl} target="_blank" rel="noreferrer">Source</a>
        </div>
      </div>
    </article>
  );
}
