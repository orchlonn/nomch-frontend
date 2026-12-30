import type { Metadata } from "next";
import { Conversation } from "@/components/conversation";
import { PageTransition } from "@/components/page-transition";
import { t } from "@/content/mn";

export const metadata: Metadata = { title: t.meta.ask };

export default function AskPage() {
  return (
    <PageTransition>
      <Conversation />
    </PageTransition>
  );
}
