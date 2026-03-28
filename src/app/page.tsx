import Link from "next/link";
import { RoleSelectorCard } from "@/components/role-selector-card";
import {
  AnimatedHero,
  AnimatedStats,
  AnimatedRoleCards,
  AnimatedRoleCardItem,
  AnimatedQuickAccess,
} from "@/components/animated-home";

const stats = [
  { label: "Active Studios", value: "250+" },
  { label: "Freelancers", value: "4.8k" },
  { label: "Live Projects", value: "120" },
  { label: "Rent Listings", value: "430" },
];

export default function Home() {
  return (
    <div className="space-y-10">
      <AnimatedHero>
        <section className="rounded-3xl border border-sky-200 bg-white p-6 shadow-xl shadow-sky-100 md:p-10">
          <div className="grid gap-8 md:grid-cols-[1.2fr_.8fr] md:items-end">
            <div className="space-y-4">
              <p className="inline-flex rounded-full border border-sky-200 bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700">
                Marketplace for creators and studios
              </p>
              <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-slate-900 md:text-6xl">
                Find gigs. Rent pro gear. Build your next shoot.
              </h1>
              <p className="max-w-xl text-slate-600">
                Freelens helps studios hire trusted freelancers and list their
                equipment. Freelancers can discover projects and rent the gear
                they need in one place.
              </p>
            </div>
            <AnimatedStats stats={stats} />
          </div>
        </section>
      </AnimatedHero>

      <AnimatedRoleCards>
        <AnimatedRoleCardItem>
          <RoleSelectorCard
            title="I am a Freelancer"
            description="Browse active studio projects, respond fast, and lock your next assignment."
            href="/freelancer"
            cta="Explore Freelance Gigs"
          />
        </AnimatedRoleCardItem>
        <AnimatedRoleCardItem>
          <RoleSelectorCard
            title="I am a Studio"
            description="List available equipment, manage inventory highlights, and discover talent."
            href="/studio"
            cta="Open Studio Dashboard"
          />
        </AnimatedRoleCardItem>
      </AnimatedRoleCards>

      <AnimatedQuickAccess>
        <section className="rounded-2xl border border-sky-200 bg-white p-6 shadow-lg shadow-sky-100">
          <h2 className="text-2xl font-semibold text-slate-900">
            Quick Access
          </h2>
          <p className="mt-2 text-slate-600">
            Need gear right now? Jump into the rent catalog and browse what
            studios have available.
          </p>
          <Link
            href="/rent"
            className="mt-4 inline-flex rounded-full bg-sky-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-sky-700"
          >
            Go to Rent Page
          </Link>
        </section>
      </AnimatedQuickAccess>
    </div>
  );
}
