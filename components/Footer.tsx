import { Mail, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-6 py-12">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Brand Column */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
              Cognitive Memory Platform
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-4 max-w-md">
              AI-powered cognitive assessment and memory training for elderly care. 
              Enabling early detection and real-time monitoring.
            </p>
            <div className="flex gap-4 text-sm">
              <a href="#" className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors text-slate-300">
                GitHub
              </a>
              <a href="#" className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors text-slate-300">
                LinkedIn
              </a>
              <a href="mailto:contact@cognitivememory.com" className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors text-slate-300">
                Email
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#features" className="text-slate-400 hover:text-blue-400 transition-colors">Features</a></li>
              <li><a href="http://localhost:8501" className="text-slate-400 hover:text-blue-400 transition-colors">Live Demo</a></li>
              <li><a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">Documentation</a></li>
              <li><a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">API Reference</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>contact@cognitivememory.com</li>
              <li>Smart India Hackathon 2026</li>
              <li>Final Year CSE Project</li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © 2026 Cognitive Memory Platform. All rights reserved.
          </p>
          <p className="text-slate-500 text-sm flex items-center gap-2">
            Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> by Abhishek Kumar Verma
          </p>
        </div>

      </div>
    </footer>
  );
}