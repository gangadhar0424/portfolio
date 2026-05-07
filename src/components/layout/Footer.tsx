import Link from "next/link";
import { Mail } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/BrandIcons";
import { profile } from "@/lib/data";

export function Footer() {
  return (
    <footer className="relative border-t border-border/60 bg-background">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-6 py-10 md:flex-row md:justify-between md:px-12 lg:px-20">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} {profile.name}. Designed and built from
          scratch.
        </p>
        <div className="flex items-center gap-4">
          <Link
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hover"
            aria-label="GitHub"
            className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
          >
            <Github size={16} />
          </Link>
          <Link
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hover"
            aria-label="LinkedIn"
            className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
          >
            <Linkedin size={16} />
          </Link>
          <Link
            href={`mailto:${profile.email}`}
            data-cursor="hover"
            aria-label="Email"
            className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
          >
            <Mail size={16} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
