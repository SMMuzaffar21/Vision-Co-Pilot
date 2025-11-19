// src/components/Footer.jsx
import {
  Github,
  Linkedin,
  Twitter,
  Instagram,
  Mail,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#050510] text-gray-300 border-t border-white/10 mt-40 font-sans">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Brand */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <h2 className="text-2xl font-semibold text-white mb-4">
              Vision<span className="text-blue-400">Copilot</span>
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-4 max-w-xs">
              Powering next-generation computer vision — detection, OCR,
              analytics, and multimodal AI solutions that empower your vision
              with intelligence.
            </p>
            <a
              href="mailto:hello@visioncopilot.ai"
              className="inline-flex items-center gap-2 text-blue-400 text-sm hover:text-blue-300 transition-colors"
            >
              <Mail className="w-4 h-4" />
              hello@visioncopilot.ai
            </a>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center lg:items-center text-center space-y-2">
            <h4 className="text-white font-semibold mb-4 tracking-wide text-sm">
              CONTACT
            </h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Contact Form
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Support Center
                </a>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div className="flex flex-col items-center lg:items-center text-center space-y-3">
            <h4 className="text-white font-semibold mb-4 tracking-wide text-sm">
              SOCIALS
            </h4>
            <div className="flex items-center justify-center gap-4">
              {[Github, Linkedin, Twitter, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Legal */}
          <div className="flex flex-col items-center lg:items-end text-center lg:text-right space-y-2">
            <h4 className="text-white font-semibold mb-4 tracking-wide text-sm">
              LEGAL
            </h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Legal Disclaimer
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 text-center py-6 text-gray-500 text-sm">
        © {new Date().getFullYear()}{" "}
        <span className="text-white font-medium">VisionCopilot</span> — Empowering AI Vision for Everyone.
      </div>
    </footer>
  );
}
