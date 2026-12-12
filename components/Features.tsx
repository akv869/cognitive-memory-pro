import { Brain, Gamepad2, Activity, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: <Brain className="w-8 h-8 text-blue-400" />,
    title: "AI Cognitive Insights",
    description: "Humara AI engine automatically patient ke game scores ko analyze karta hai aur cognitive decline ya improvement ko real-time mein detect karta hai."
  },
  {
    icon: <Gamepad2 className="w-8 h-8 text-purple-400" />,
    title: "Elderly-Friendly Games",
    description: "Bade buttons, high contrast, aur familiar emojis ke saath design kiya gaya Memory Match game, jo buzurgon ke liye aasan aur engaging hai."
  },
  {
    icon: <Activity className="w-8 h-8 text-pink-400" />,
    title: "Caregiver Dashboard",
    description: "Family members aur doctors ke liye ek dedicated dashboard jahan progress charts, average scores, aur AI recommendations ek jagah dikhte hain."
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-green-400" />,
    title: "No-Login & Secure",
    description: "Elderly users ke liye complex passwords ki zaroorat nahi. Device fingerprint se secure, anonymous sessions automatically create hote hain."
  }
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Why Choose Our Platform?
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Designed specifically for the Indian healthcare ecosystem, combining cutting-edge AI with extreme simplicity.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="p-8 rounded-2xl bg-slate-800/50 border border-slate-700 hover:border-blue-500/50 transition-all hover:bg-slate-800 group"
            >
              <div className="mb-4 p-3 bg-slate-900 rounded-xl w-fit group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}