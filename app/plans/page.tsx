import type { Metadata } from "next";
import Link from "next/link";
import { PageTransition } from "@/components/page-transition";
import { buttonStyles } from "@/components/ui/button";
import { t } from "@/content/mn";

export const metadata: Metadata = { title: t.meta.plans };

const plans = [
  { ...t.plans.people, href: "/ask" },
  { ...t.plans.pro, href: "/pro" },
  { ...t.plans.org, href: "/pro" },
] as const;

export default function PlansPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-8 md:py-16">
        <h1 className="font-display text-title font-semibold">{t.plans.title}</h1>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">{t.plans.lead}</p>
        <ul className="@container mt-10 border-b border-line">
          {plans.map((plan) => (
            <li
              key={plan.name}
              className="grid items-start gap-x-12 gap-y-6 border-t border-line py-10 @3xl:grid-cols-[1fr_1.3fr_14rem]"
            >
              <div>
                <h2 className="font-display text-3xl font-semibold">{plan.name}</h2>
                <p className="mt-1 text-lg text-muted">{plan.who}</p>
              </div>
              <ul className="grid gap-2.5">
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <Link
                href={plan.href}
                transitionTypes={["forward"]}
                className={buttonStyles("outline", "justify-self-start")}
              >
                {plan.action}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </PageTransition>
  );
}
