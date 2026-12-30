import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { t } from "@/content/mn";

export default function LawyerNotFound() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-16 sm:px-8">
      <h1 className="font-display text-title font-semibold">{t.profile.notFound}</h1>
      <p className="mt-3 mb-8 text-lg text-muted">{t.profile.notFoundLead}</p>
      <Link href="/lawyers" className={buttonStyles("outline")}>
        {t.home.allLawyers}
      </Link>
    </main>
  );
}
