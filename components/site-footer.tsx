import Link from "next/link";
import { navigation, siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__bottom">
        <p>© {new Date().getFullYear()} {siteConfig.name}</p>
        <nav className="footer-inline" aria-label="Footer">
          {navigation.filter(item => item.href !== "/").map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
          {siteConfig.socials.map((social) => (
            <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
              {social.label}
            </a>
          ))}
          <Link href={siteConfig.resumeHref}>Resume</Link>
        </nav>
      </div>
    </footer>
  );
}
