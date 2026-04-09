import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for the Monetix iOS app.",
};

export default function TermsPage() {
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
            Terms of Use
          </h1>
          <p className="text-sm text-slate-400">Last updated: March 2026</p>
          <p className="max-w-2xl text-base leading-8 text-slate-300">
            By using Monetix, you agree to the following terms.
          </p>
        </div>

        <div className="mt-12 space-y-8">
          <section className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h2 className="font-[var(--font-serif)] text-3xl font-medium text-white">
              1. Use of the App
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-300">
              Monetix allows users to create visual "memory tickets" using
              their own photos.
            </p>
            <p className="mt-4 text-base leading-8 text-slate-300">
              You agree to use the app responsibly and not for unlawful
              purposes.
            </p>
          </section>

          <section className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h2 className="font-[var(--font-serif)] text-3xl font-medium text-white">
              2. User Content
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-300">
              All content created in Monetix belongs to you.
            </p>
            <p className="mt-4 text-base leading-8 text-slate-300">
              You are responsible for the content you create and share.
            </p>
            <p className="mt-4 text-base leading-8 text-slate-300">
              You agree not to use the app to create or share:
            </p>
            <ul className="mt-4 space-y-3 text-base leading-8 text-slate-300">
              <li>- illegal content</li>
              <li>- copyrighted material without permission</li>
              <li>- harmful or abusive content</li>
            </ul>
          </section>

          <section className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h2 className="font-[var(--font-serif)] text-3xl font-medium text-white">
              3. No Warranty
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-300">
              Monetix is provided "as is" without warranties of any kind.
            </p>
            <p className="mt-4 text-base leading-8 text-slate-300">
              We do not guarantee that the app will always be available or
              error-free.
            </p>
          </section>

          <section className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h2 className="font-[var(--font-serif)] text-3xl font-medium text-white">
              4. Limitation of Liability
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-300">
              We are not responsible for any damages or losses resulting from
              the use of the app.
            </p>
          </section>

          <section className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h2 className="font-[var(--font-serif)] text-3xl font-medium text-white">
              5. Changes to the App
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-300">
              We may update, modify, or discontinue parts of the app at any
              time.
            </p>
          </section>

          <section className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h2 className="font-[var(--font-serif)] text-3xl font-medium text-white">
              6. Termination
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-300">
              We may restrict access to the app if these terms are violated.
            </p>
          </section>

          <section className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h2 className="font-[var(--font-serif)] text-3xl font-medium text-white">
              7. Contact
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-300">
              For questions:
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
