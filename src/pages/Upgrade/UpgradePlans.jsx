import { useState } from "react";
import { BriefcaseBusiness, Check, Crown, UsersRound } from "lucide-react";

const plans = [
  {
    name: "Free",
    description: "For getting started with task management.",
    icon: BriefcaseBusiness,
    features: ["Basic task management", "Task board and status tracking"],
    current: true,
  },
  {
    name: "Pro",
    description: "For advanced project management.",
    icon: Crown,
    features: ["Advanced project management", "Expanded project workflows"],
  },
  {
    name: "Team",
    description: "For team collaboration and management.",
    icon: UsersRound,
    features: ["Team collaboration", "Shared team management"],
  },
];

function UpgradePlans() {
  const [selectedPlan, setSelectedPlan] = useState("");

  return (
    <section aria-labelledby="upgrade-plans-title">
      <div className="mb-6">
        <h2
          id="upgrade-plans-title"
          className="text-xl font-bold text-[#102A4C] sm:text-2xl"
        >
          Choose a TaskFlow plan
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Compare workspace options. Plans are previews; billing is not connected.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {plans.map(({ name, description, icon: Icon, features, current }) => {
          const isSelected = selectedPlan === name;

          return (
            <article
              key={name}
              className={`relative flex flex-col rounded-2xl border p-5 sm:p-6 ${
                isSelected
                  ? "border-[#356B9A] bg-[#DCEBFA]/70 ring-2 ring-[#356B9A]/20"
                  : "border-[#B7D2EA] bg-[#DCEBFA]/40"
              }`}
            >
              {current && !isSelected && (
                <span className="absolute right-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#356B9A]">
                  Current plan
                </span>
              )}
              {isSelected && (
                <span className="absolute right-4 top-4 rounded-full bg-[#356B9A] px-3 py-1 text-xs font-semibold text-white">
                  Selected
                </span>
              )}

              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#356B9A] shadow-sm">
                <Icon size={22} />
              </div>
              <h3 className="text-lg font-semibold text-[#17385f]">{name} Plan</h3>
              <p className="mt-1 min-h-10 text-sm text-slate-600">{description}</p>

              <ul className="my-5 flex-1 space-y-3">
                {features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-slate-700"
                  >
                    <Check size={17} className="mt-0.5 shrink-0 text-[#356B9A]" />
                    {feature}
                  </li>
                ))}
              </ul>

              {current ? (
                <button
                  type="button"
                  onClick={() => setSelectedPlan(name)}
                  aria-pressed={isSelected}
                  className={`w-full rounded-xl border border-[#B7D2EA] px-4 py-3 text-sm font-semibold transition hover:bg-[#DCEBFA] focus:outline-none focus:ring-2 focus:ring-[#356B9A]/40 focus:ring-offset-2 ${
                    isSelected
                      ? "bg-[#DCEBFA] text-[#356B9A]"
                      : "bg-white text-slate-600"
                  }`}
                >
                  {isSelected ? "Current plan selected" : "Select current plan"}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setSelectedPlan(name)}
                  aria-pressed={isSelected}
                  className="w-full rounded-xl bg-[#356B9A] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#2D5A82] focus:outline-none focus:ring-2 focus:ring-[#356B9A]/40 focus:ring-offset-2"
                >
                  {isSelected ? "Selected for preview" : "Upgrade Now"}
                </button>
              )}
            </article>
          );
        })}
      </div>

      {selectedPlan && (
        <p
          role="status"
          className="mt-5 rounded-xl border border-[#B7D2EA] bg-white p-4 text-sm text-[#17385f]"
        >
          {selectedPlan === "Free"
            ? "Free Plan selected. It is already your current plan; no payment is needed."
            : `${selectedPlan} Plan selected for preview. No subscription or payment has been started because billing is not connected.`}
        </p>
      )}
    </section>
  );
}

export default UpgradePlans;
