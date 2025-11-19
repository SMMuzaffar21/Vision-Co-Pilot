import { Brain } from "lucide-react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="sticky top-0 left-0 w-full z-50 bg-gradient-to-b from-[#05060a]/80 to-transparent backdrop-blur-2xl border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-10 py-6 flex items-center justify-between">
        {/* Logo - clickable link to home */}
        <Link to="/" className="flex items-center gap-3 group">
          <Brain className="w-9 h-9 text-blue-400 group-hover:scale-110 transition-transform duration-300" />
          <h1 className="text-2xl font-semibold text-white tracking-wide group-hover:text-blue-400 transition-colors">
            Vision<span className="text-blue-400">Copilot</span>
          </h1>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-10 text-gray-300 text-lg font-medium">
          <Link to="/" className="hover:text-blue-400 transition-all">
            Home
          </Link>
          <Link to="/object-detection" className="hover:text-blue-400 transition-all">
            Vision AI
          </Link>
          <Link to="/ocr" className="hover:text-blue-400 transition-all">
            OCR
          </Link>
          <Link to="/face-analysis" className="hover:text-blue-400 transition-all">
            Face
          </Link>
          <Link to="/document-ai" className="hover:text-blue-400 transition-all">
            Docs AI
          </Link>
        </nav>
      </div>
    </header>
  );
}
