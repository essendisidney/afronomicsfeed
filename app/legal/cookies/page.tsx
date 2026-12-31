import type { Metadata } from "next";
import Link from "next/link";
import { ProsePage } from "@/components/data/ProsePage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookies",
  alternates: { canonical: `${site.url}/legal/cookies` },
  description: "How Afronomics uses cookies and local storage.",
};

export default function CookiesPage() {
  return (
    <ProsePage share={false} crumbs={[{ href: "/", label: "Home" }, { href: "/legal/privacy", label: "Legal" }, { label: "Cookies" }]} kicker="Legal" title="Cookies">
      <p>Afronomics does not use advertising or cross-site tracking cookies.</p>
      <ul>
        <li>
          <strong>Theme preference</strong> — your light or dark choice is kept in your browser’s local storage. It never leaves your device.
        </li>
        <li>
          <strong>First visit</strong> — the date of your first visit is kept in your browser’s local storage, so our page count can tell a new
          reader from a returning one. Only a yes or no (“has visited before”) is sent with the count; the date itself never leaves your device.
        </li>
        <li>
          <strong>Surveys</strong> — once you answer or close a one-question survey, a marker in local storage stops us asking again. It never
          leaves your device.
        </li>
        <li>
          <strong>Payments</strong> — when you pay, Paystack’s hosted checkout sets its own cookies under its own policy.
        </li>
        <li>
          <strong>Hosting</strong> — our host may use strictly necessary cookies for security and performance.
        </li>
      </ul>
      <p>
        If this changes, this page changes first. See also the <Link href="/legal/privacy">privacy notice</Link>.
      </p>
    </ProsePage>
  );
}
