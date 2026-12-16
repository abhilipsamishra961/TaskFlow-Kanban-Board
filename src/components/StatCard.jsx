
import { ArrowRight } from "lucide-react";

function StatCard({ stat }) {
  const Icon = stat.icon;

  return (
    <div className={`relative overflow-hidden bg-white border-2 ${stat.border} rounded-2xl p-5 hover:-translate-y-1 transition-all duration-300 shadow-sm min-h-[185px]`}>

      <div className="relative z-10">

        <div className="flex items-center gap-3">

          <div className={`w-11 h-11 rounded-full flex items-center justify-center ${stat.bg} ${stat.color}`}>
            <Icon size={22} />
          </div>

          <p className="text-slate-700 text-sm font-semibold">
            {stat.title}
          </p>

        </div>

        <h2 className="text-3xl font-bold mt-4 text-slate-900 tracking-tight">
          {stat.value}
        </h2>

        <p className="text-slate-500 text-xs mt-1">
          Project overview
        </p>

      </div>

      <div className={`absolute -right-5 -bottom-12 w-32 h-24 rounded-full blur-2xl opacity-30 ${stat.bg}`} />

      <div className={`absolute bottom-4 right-4 w-8 h-8 rounded-full flex items-center justify-center ${stat.bg} ${stat.color}`}>
        <ArrowRight size={17} />
      </div>

    </div>
  );
}

export default StatCard;
