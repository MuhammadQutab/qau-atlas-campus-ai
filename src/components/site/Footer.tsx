import { LogoMark } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-border/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-10 text-center sm:px-6 md:flex-row md:justify-between md:text-left">
        <div className="flex items-center gap-3">
          <LogoMark className="size-7" />
          <span className="font-display text-base">Quaid-i-Azam University, Islamabad</span>
        </div>
        <p className="text-sm text-muted-foreground">
          AI assistant, verify official details on the{" "}
          <a
            href="https://qau.edu.pk"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-foreground underline decoration-gold underline-offset-4"
          >
            QAU website
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
