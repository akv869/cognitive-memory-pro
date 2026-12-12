const stats = [
  {
    number: "85%",
    label: "Early Detection Rate",
    description: "Cognitive decline ko 3 mahine pehle detect karta hai"
  },
  {
    number: "100%",
    label: "No-Login Required",
    description: "Elderly users ke liye zero friction experience"
  },
  {
    number: "24/7",
    label: "Real-Time Monitoring",
    description: "Caregivers ko hamesha updated insights milte hain"
  },
  {
    number: "3x",
    label: "Faster Assessment",
    description: "Traditional tests se 3x tez cognitive evaluation"
  }
];

export default function Stats() {
  return (
    <section className="py-24 bg-gradient-to-br from-blue-900/20 via-slate-900 to-purple-900/20">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Impact in Numbers
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Real results from our AI-powered cognitive assessment platform
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="text-center p-8 rounded-2xl bg-slate-800/30 border border-slate-700 hover:border-blue-500/50 transition-all hover:bg-slate-800/50"
            >
              {/* Big Number */}
              <div className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-3">
                {stat.number}
              </div>

              {/* Label */}
              <div className="text-lg font-semibold text-white mb-2">
                {stat.label}
              </div>

              {/* Description */}
              <p className="text-slate-400 text-sm leading-relaxed">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}