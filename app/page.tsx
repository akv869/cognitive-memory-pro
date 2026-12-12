import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Stats from "@/components/Stats";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-slate-950 text-white">
      
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center min-h-[80vh] p-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-slate-950 to-purple-900/20 pointer-events-none" />

        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium">
            🧠 Smart India Hackathon 2026 • Final Year Project
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Cognitive Memory
            </span>
            <br />
            <span className="text-slate-100">Platform</span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            AI-powered cognitive assessment and memory training designed for elderly care. 
            Enable early detection, track real-time progress, and empower caregivers with actionable insights.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href="http://localhost:8501" 
              className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-500/25 hover:scale-105 flex items-center gap-2"
            >
              🚀 Launch Live Prototype
            </a>
            
            <a 
              href="#features" 
              className="px-8 py-4 border border-slate-700 hover:bg-slate-800 text-slate-200 font-semibold rounded-xl transition-all hover:scale-105"
            >
              Explore Features ↓
            </a>
          </div>

          <div className="mt-16 pt-8 border-t border-slate-800">
            <p className="text-sm text-slate-500 mb-4">Powered by Modern Tech Stack</p>
            <div className="flex flex-wrap justify-center gap-3 text-sm text-slate-400">
              <span className="px-3 py-1 bg-slate-900 rounded-md border border-slate-800">Next.js 16</span>
              <span className="px-3 py-1 bg-slate-900 rounded-md border border-slate-800">FastAPI</span>
              <span className="px-3 py-1 bg-slate-900 rounded-md border border-slate-800">AI Engine</span>
              <span className="px-3 py-1 bg-slate-900 rounded-md border border-slate-800">PostgreSQL</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <Features />

      {/* How It Works Section */}
      <HowItWorks />

      {/* Stats Section */}
      <Stats />

      {/* CTA Section */}
      <CTA />

      {/* Footer */}
      <Footer />

    </main>
  );
}