import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for the Monetix iOS app.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen px-6 py-12 sm:py-16">
      <div className="mx-auto w-full max-w-3xl">
        <Link
          href="/"
          className="inline-flex text-sm text-slate-400 transition-colors duration-200 hover:text-white"
        >
          Back to Monetix
        </Link>

        <div className="mt-10 space-y-6">
          <p className="text-xs uppercase tracking-[0.28em] text-slate-400">
            Legal
          </p>
          <h1 className="font-[var(--font-serif)] text-5xl font-medium tracking-[-0.04em] text-white sm:text-6xl">
            Privacy Policy
          </h1>
          <p className="text-sm text-slate-400">Last updated: March 2026</p>
          <p className="max-w-2xl text-base leading-8 text-slate-300">
            Monetix ("we", "our", or "us") respects your privacy.
          </p>
          <p className="max-w-2xl text-base leading-8 text-slate-300">
            This Privacy Policy explains how our app handles your information.
          </p>
        </div>

        <div className="mt-12 space-y-8">
          <section className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h2 className="font-[var(--font-serif)] text-3xl font-medium text-white">
              1. Information We Collect
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-300">
              Monetix does not collect, store, or transmit personal data.
            </p>
            <ul className="mt-4 space-y-3 text-base leading-8 text-slate-300">
              <li>- Photos taken in the app are stored locally on your device.</li>
              <li>- We do not upload your photos to any server.</li>
              <li>
                - We do not collect personal identifiers such as name, email, or
                location.
              </li>
            </ul>
          </section>

          <section className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h2 className="font-[var(--font-serif)] text-3xl font-medium text-white">
              2. Camera Access
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-300">
              Monetix requires access to your device camera in order to create
              visual content.
            </p>
            <p className="mt-4 text-base leading-8 text-slate-300">
              All captured images remain on your device unless you choose to
              share them.
            </p>
          </section>

          <section className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h2 className="font-[var(--font-serif)] text-3xl font-medium text-white">
              3. Data Usage
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-300">
              We do not use your data for:
            </p>
            <ul className="mt-4 space-y-3 text-base leading-8 text-slate-300">
              <li>- Tracking</li>
              <li>- Advertising</li>
              <li>- Analytics</li>
              <li>- Profiling</li>
            </ul>
          </section>

          <section className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h2 className="font-[var(--font-serif)] text-3xl font-medium text-white">
              4. Third-Party Services
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-300">
              Monetix does not use third-party analytics or tracking tools.
            </p>
          </section>

          <section className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h2 className="font-[var(--font-serif)] text-3xl font-medium text-white">
              5. Data Security
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-300">
              Since your data remains on your device, you are in control of your
              information.
            </p>
          </section>

          <section className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h2 className="font-[var(--font-serif)] text-3xl font-medium text-white">
              6. Children's Privacy
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-300">
              Monetix does not knowingly collect any data from children.
            </p>
          </section>

          <section className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h2 className="font-[var(--font-serif)] text-3xl font-medium text-white">
              7. Changes
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-300">
              We may update this Privacy Policy from time to time.
            </p>
          </section>

          <section className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h2 className="font-[var(--font-serif)] text-3xl font-medium text-white">
              8. Contact
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-300">
              If you have any questions, contact:
            </p>
            <p className="mt-4 text-base leading-8 text-slate-300">
              monetixphoto@outlook.com
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
