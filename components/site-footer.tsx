import { t } from "@/content/mn";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-2 px-4 py-8 text-sm text-muted sm:px-8">
        <p className="max-w-prose">{t.footer.disclaimer}</p>
        <p className="max-w-prose">{t.footer.demo}</p>
      </div>
    </footer>
  );
}
