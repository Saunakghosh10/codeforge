import { stats } from "@/data/landing";

export function StatsBar() {
  return (
    <section className="border-y border-white/10 bg-white/[0.03]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-7 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
              {stat.value}
              <span className="text-[#ff4fa2]">{stat.suffix}</span>
            </p>
            <p className="mt-2 text-sm uppercase tracking-[0.22em] text-white/38">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
