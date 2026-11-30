import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { ArrowUpRight, Code2, Command, LayoutGrid, Plus, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
}
export function SectionHeading({
  number,
  label,
  title,
  description,
  children,
}: {
  number: string;
  label: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">
          <span>{number}</span> / {label}
        </p>
        <h2>
          {title}
          <span className="text-primary">.</span>
        </h2>
        {description && <p className="section-description">{description}</p>}
      </div>
      {children}
    </div>
  );
}
export function ProjectPreview({
  kind,
  image,
}: {
  kind: string;
  image?: { src: string; alt: string; fit: "cover" | "contain" };
}) {
  return (
    <div className={`project-preview preview-${kind}${image ? " preview-has-image" : ""}`}>
      {image ? (
        <img
          className={`project-preview-image${image.fit === "contain" ? " project-preview-image-contain" : ""}`}
          src={image.src}
          alt={image.alt}
        />
      ) : kind === "dashboard" ? (
        <div className="mock-window">
          <div className="mock-top">
            <span className="window-dots">● ● ●</span>
            <span>project / dashboard</span>
          </div>
          <div className="mock-dashboard">
            <div className="mock-sidebar">
              <LayoutGrid size={17} />
              <div />
              <div />
              <div />
            </div>
            <div className="mock-main">
              <div className="mock-heading">
                Overview <Plus size={12} />
              </div>
              <div className="mock-stats">
                <div />
                <div />
                <div />
              </div>
              <div className="mock-chart">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
              <div className="mock-lines">
                <div />
                <div />
              </div>
            </div>
          </div>
        </div>
      ) : kind === "creative" ? (
        <div className="mock-creative">
          <Command size={20} />
          <span>AN EXPLORATION IN</span>
          <strong>
            Less, but
            <br />
            better.
          </strong>
          <div className="creative-line" />
          <ArrowUpRight size={22} />
        </div>
      ) : (
        <div className="mock-window terminal-window">
          <div className="mock-top">
            <span className="window-dots">● ● ●</span>
            <span>
              <Terminal size={12} /> your-project
            </span>
          </div>
          <div className="terminal-code">
            <p>
              <span>~</span> $ start something new
            </p>
            <p className="text-muted-foreground">→ Initializing your next idea...</p>
            <br />
            <p>
              <span>const</span> curiosity = {"{"}
            </p>
            <p>
              {" "}
              explore: <em>true</em>,
            </p>
            <p>
              {" "}
              create: <em>true</em>,
            </p>
            <p>
              {" "}
              keepLearning: <em>true</em>
            </p>
            <p>{"}"};</p>
            <br />
            <p>
              <span>✓</span> Ready to build. <b className="cursor-block" />
            </p>
          </div>
        </div>
      )}
      <span className="preview-label">
        <Code2 size={11} /> {image ? "PROJECT IMAGE" : "SAMPLE PREVIEW"}
      </span>
    </div>
  );
}
export function SocialButton({
  label,
  children,
  onClick,
}: {
  label: string;
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <Button variant="ghost" size="icon" aria-label={label} title={label} onClick={onClick}>
      {children}
    </Button>
  );
}
