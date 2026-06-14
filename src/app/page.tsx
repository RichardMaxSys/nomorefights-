import Link from "next/link";

const CARDS = [
  {
    href: "/foods",
    icon: "🍽",
    title: "Manage Foods",
    desc: "Add, edit, and organize your food list",
  },
  {
    href: "/picker",
    icon: "🎲",
    title: "Start Picker",
    desc: "Vote with your group and decide together",
  },
  {
    href: "/history",
    icon: "📋",
    title: "History",
    desc: "See past picks and favorites",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col items-center gap-8 pt-4">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-foreground">
          What should we eat?
        </h2>
        <p className="mt-2 text-muted">
          Pass the phone and let everyone vote.
          <br />
          Highest score wins. No more fights.
        </p>
      </div>

      <div className="flex w-full flex-col gap-4">
        {CARDS.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="flex items-center gap-4 rounded-2xl bg-card p-5 border border-card-border shadow-sm transition-shadow hover:shadow-md active:scale-[0.98]"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary-light/10 text-2xl">
              {card.icon}
            </span>
            <div>
              <h3 className="font-semibold text-foreground">{card.title}</h3>
              <p className="text-sm text-muted">{card.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
