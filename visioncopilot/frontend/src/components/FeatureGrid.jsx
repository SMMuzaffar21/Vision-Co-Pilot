import { Camera, FileText, Image, Users, Brain, Globe, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function FeatureGrid() {
  // 🧩 Core Vision Features
  const coreFeatures = [
    {
      icon: <Camera className="w-12 h-12 text-blue-400" />,
      title: "Object Detection",
      desc: "Detect and classify objects in real time using advanced AI models.",
      link: "/object-detection",
    },
    {
      icon: <FileText className="w-12 h-12 text-cyan-400" />,
      title: "OCR & Text Extraction",
      desc: "Extract text from images and scanned documents with high precision and speed.",
      link: "/ocr",
    },
    {
      icon: <Image className="w-12 h-12 text-purple-400" />,
      title: "Image Captioning",
      desc: "Generate meaningful captions and visual descriptions using multimodal AI.",
      link: "/image-captioning",
    },
    {
      icon: <Users className="w-12 h-12 text-pink-400" />,
      title: "Face Analysis",
      desc: "Detect, recognize, and analyze faces securely with emotion tracking.",
      link: "/face-analysis",
    },
    {
      icon: <Brain className="w-12 h-12 text-yellow-400" />,
      title: "Document AI",
      desc: "Classify, summarize, and extract structured insights from documents.",
      link: "/document-ai",
    },
    {
      icon: <Globe className="w-12 h-12 text-green-400" />,
      title: "Multilingual Vision",
      desc: "Understand and translate visual data across multiple languages seamlessly.",
      link: "/multilingual-vision",
    },
  ];

  // ⚡ Advanced AI Capabilities
  const advancedFeatures = [
    {
      icon: <Sparkles className="w-12 h-12 text-orange-400" />,
      title: "Generative Vision",
      desc: "Create, edit, and enhance images using advanced generative AI.",
      link: "/generative-vision",
    },
  ];

  return (
    <section className="relative flex flex-col items-center justify-center py-40 px-6 bg-gradient-to-b from-[#050510] via-[#060A13] to-[#050510]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(30,64,175,0.15),transparent_70%)] blur-3xl"></div>

      {/* Section Title */}
      <div className="relative z-10 text-center mb-24">
        <h2 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">
          Explore VisionCopilot Features
        </h2>
        <p className="text-gray-400 text-xl max-w-3xl mx-auto">
          Each module is powered by advanced AI to handle your visual
          intelligence tasks — effortlessly.
        </p>
      </div>

      {/* 🧠 Core AI Features */}
      <div className="relative z-10 max-w-7xl w-full grid sm:grid-cols-2 lg:grid-cols-3 gap-14 px-6 mb-32">
        {coreFeatures.map((feature, i) => (
          <FeatureCard key={i} feature={feature} />
        ))}
      </div>

      {/* ⚡ Advanced AI Features */}
      <div className="relative z-10 text-center mb-12">
        <h3 className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-yellow-400 text-transparent bg-clip-text mb-4">
          Advanced Features
        </h3>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Experience the next generation of visual intelligence through
          creativity and generative AI.
        </p>
      </div>

      <div className="relative z-10 max-w-3xl w-full grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-14 px-6">
        {advancedFeatures.map((feature, i) => (
          <FeatureCard key={i} feature={feature} />
        ))}
      </div>
    </section>
  );
}

/* ------------------------
   Reusable Feature Card
-------------------------*/
function FeatureCard({ feature }) {
  return (
    <div className="relative group p-10 flex flex-col items-center text-center rounded-3xl border border-white/10 bg-white/10 backdrop-blur-2xl shadow-[0_8px_40px_-10px_rgba(0,0,0,0.5)] hover:border-blue-500/60 hover:shadow-[0_0_45px_-5px_rgba(59,130,246,0.6)] transition-all duration-500">
      <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
        {feature.icon}
      </div>

      {feature.link ? (
        <Link
          to={feature.link}
          className="text-2xl font-semibold text-white mb-3 hover:text-blue-400 transition-all"
        >
          {feature.title}
        </Link>
      ) : (
        <h3 className="text-2xl font-semibold text-white mb-3">{feature.title}</h3>
      )}

      <p className="text-gray-400 text-base leading-relaxed max-w-xs mx-auto">
        {feature.desc}
      </p>

      <div className="absolute inset-0 opacity-0 group-hover:opacity-40 transition-all duration-500 bg-gradient-to-br from-blue-500/30 via-cyan-400/20 to-transparent rounded-3xl blur-2xl"></div>
    </div>
  );
}
