import { useEffect, useState } from "react";
import { TypeAnimation } from "react-type-animation";
import { Camera, FileText, Image, Users, Brain, Globe, Sparkles } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function Hero() {
  const [backendStatus, setBackendStatus] = useState("Connecting...");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/hello")
      .then((res) => res.json())
      .then((data) => setBackendStatus(data.response))
      .catch(() => setBackendStatus("❌ Backend not reachable"));
  }, []);

  const coreFeatures = [
    { icon: <Camera className="w-12 h-12 text-blue-400" />, title: "Object Detection", desc: "Detect and classify objects in real time.", link: "/object-detection" },
    { icon: <FileText className="w-12 h-12 text-cyan-400" />, title: "OCR & Text Extraction", desc: "Extract printed or handwritten text from images.", link: "/ocr" },
    { icon: <Image className="w-12 h-12 text-purple-400" />, title: "Image Captioning", desc: "Generate meaningful captions using AI.", link: "/image-captioning" },
    { icon: <Users className="w-12 h-12 text-pink-400" />, title: "Face Analysis", desc: "Detect and analyze faces with emotion tracking.", link: "/face-analysis" },
    { icon: <Brain className="w-12 h-12 text-yellow-400" />, title: "Document AI", desc: "Extract structured insights from documents.", link: "/document-ai" },
    { icon: <Globe className="w-12 h-12 text-green-400" />, title: "Multilingual Vision", desc: "Translate visual data across languages.", link: "/multilingual-vision" },
  ];

  const advancedFeatures = [
    { icon: <Sparkles className="w-12 h-12 text-orange-400" />, title: "Generative Vision", desc: "Create, edit, and enhance images with generative AI.", link: "/generative-vision" },
  ];

  return (
    <section className="section-spacing relative z-10 min-h-screen w-full text-white flex flex-col items-center justify-start overflow-hidden">
      {/* Intro */}
      <div className="relative z-20 text-center px-4 max-w-4xl">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
          Empower Your <span className="text-blue-400">Vision</span> with AI
        </h1>
        <TypeAnimation
          sequence={[
            "Object Detection. OCR. Face Analytics. Image Captioning. Document Intelligence.",
            2000,
            "",
          ]}
          wrapper="p"
          repeat={Infinity}
          className="text-gray-300 text-lg md:text-xl mb-8"
        />
      </div>

      {/* Core Features */}
      <FeatureGridSection title="Core Features" features={coreFeatures} />

      {/* Advanced Features */}
      <FeatureGridSection title="Advanced Features" features={advancedFeatures} gradient="from-orange-400 to-yellow-400" />
    </section>
  );
}

/* 🔹 Reusable Grid Section */
function FeatureGridSection({ title, features, gradient = "from-blue-400 to-cyan-400" }) {
  return (
    <div className="relative z-20 mt-28 w-full flex flex-col items-center pb-40">
      <h2 className={`text-4xl font-bold mb-10 bg-gradient-to-r ${gradient} text-transparent bg-clip-text`}>
        {title}
      </h2>
      <div className="max-w-7xl w-full px-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-12">
        {features.map((feature, i) => (
          <div
            key={i}
            className="relative group p-10 flex flex-col items-center text-center rounded-3xl border border-white/10 bg-white/10 backdrop-blur-2xl shadow-[0_8px_40px_-10px_rgba(0,0,0,0.5)] hover:border-blue-500/60 hover:shadow-[0_0_45px_-5px_rgba(59,130,246,0.6)] transition-all duration-500"
          >
            <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
              {feature.icon}
            </div>
            <NavLink
              to={feature.link}
              className="text-2xl font-semibold mb-3 text-white hover:text-blue-400 transition-all"
            >
              {feature.title}
            </NavLink>
            <p className="text-gray-400 text-base leading-relaxed max-w-xs mx-auto">
              {feature.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
