import { UserPlus, Gamepad2, Brain, TrendingUp } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: <UserPlus className="w-10 h-10" />,
    title: "No-Login Start",
    description: "Koi complex registration nahi. Device fingerprint se automatic secure session create hota hai."
  },
  {
    number: "02",
    icon: <Gamepad2 className="w-10 h-10" />,
    title: "Play Cognitive Games",
    description: "Elderly-friendly Memory Match aur doosre games khelein. Bade buttons, familiar emojis."
  },
  {
    number: "03",
    icon: <Brain className="w-10 h-10" />,
    title: "AI Analyzes Performance",
    description: "Humara AI engine automatically scores ko track karta hai aur cognitive trends detect karta hai."
  },
  {
    number: "04",
    icon: <TrendingUp className="w-10 h-10" />,
    title: "Get Actionable Insights",
    description: "Caregivers aur doctors ko real-time recommendations milte hain - improving, stable, ya declining."
  }
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-slate-950">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            How It Works
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Simple 4-step process se cognitive health track karein
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="relative p-6 rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700 hover:border-blue-500/50 transition-all group"
            >
              {/* Step Number */}
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/25">
                {step.number}
              </div>

              {/* Icon */}
              <div className="mb-4 mt-4 p-4 bg-slate-900 rounded-xl w-fit text-blue-400 group-hover:scale-110 transition-transform">
                {step.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-white mb-3">
                {step.title}
              </h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                {step.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}