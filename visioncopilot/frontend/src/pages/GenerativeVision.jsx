import { useState } from "react";
import { Image as ImageIcon, Sparkles, ArrowLeft, Loader2, Wand2, Eraser } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/header/Header";
import ThreeBackground from "../components/ThreeBackground";
import Footer from "../components/footer/Footer";

export default function GenerativeVisionPage() {
  const [prompt, setPrompt] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState("generate"); // "generate" | "inpaint"

  const handleFileChange = (e) => {
    const uploaded = e.target.files[0];
    setFile(uploaded);
    setPreview(URL.createObjectURL(uploaded));
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return alert("Please enter a creative prompt first.");
    if (mode === "inpaint" && !file) return alert("Please upload an image to edit.");

    setLoading(true);

    const formData = new FormData();
    formData.append("prompt", prompt);
    if (file) formData.append("file", file);

    const endpoint =
      mode === "inpaint"
        ? "http://127.0.0.1:8000/api/inpaint"
        : "http://127.0.0.1:8000/api/generate-image";

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Generation failed");
      const blob = await res.blob();
      const imageUrl = URL.createObjectURL(blob);
      setResult(imageUrl);
    } catch (err) {
      console.error(err);
      alert("⚠️ " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full min-h-screen overflow-x-hidden bg-[#050510]">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <ThreeBackground />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen text-white">
        <Header />

        {/* Main Section */}
        <section className="flex-1 flex flex-col items-center justify-center px-6 pt-32 pb-20">
          <div className="max-w-3xl w-full text-center space-y-10">
            {/* Back link */}
            <div className="flex items-center justify-start">
              <Link
                to="/"
                className="flex items-center gap-2 text-gray-400 hover:text-blue-400 transition-all text-sm md:text-base"
              >
                <ArrowLeft className="w-5 h-5" /> Back
              </Link>
            </div>

            {/* Title */}
            <div>
              <h1 className="text-4xl md:text-5xl font-bold flex items-center justify-center gap-3 mb-3">
                <Sparkles className="w-9 h-9 text-orange-400" />
                <span>Generative Vision</span>
              </h1>
              <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
                Use cutting-edge AI to create, edit, or enhance images directly from your imagination.
              </p>
            </div>

            {/* Upload Card */}
            <div className="relative p-10 rounded-3xl border border-white/10 bg-white/10 backdrop-blur-2xl shadow-[0_0_40px_-10px_rgba(255,165,0,0.3)] hover:border-orange-400/40 transition-all max-w-2xl mx-auto">
              <div className="flex flex-col items-center gap-6">
                {/* Mode Toggle */}
                <div className="flex justify-center items-center gap-4">
                  <button
                    onClick={() => setMode("generate")}
                    className={`flex items-center gap-2 px-5 py-2 rounded-lg font-medium transition-all ${
                      mode === "generate"
                        ? "bg-orange-500 text-white"
                        : "bg-white/5 text-gray-400 hover:bg-white/10"
                    }`}
                  >
                    <Wand2 className="w-4 h-4" /> Text → Image
                  </button>
                  <button
                    onClick={() => setMode("inpaint")}
                    className={`flex items-center gap-2 px-5 py-2 rounded-lg font-medium transition-all ${
                      mode === "inpaint"
                        ? "bg-orange-500 text-white"
                        : "bg-white/5 text-gray-400 hover:bg-white/10"
                    }`}
                  >
                    <Eraser className="w-4 h-4" /> Image Editing
                  </button>
                </div>

                {/* File Upload (Inpaint mode only) */}
                {mode === "inpaint" && (
                  <label
                    htmlFor="file"
                    className="w-full cursor-pointer border border-dashed border-gray-500/40 rounded-xl p-6 hover:border-orange-400/60 transition-all bg-white/5"
                  >
                    <input
                      id="file"
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    {file ? (
                      <p className="text-gray-300 text-sm truncate">
                        🖼️ {file.name}
                      </p>
                    ) : (
                      <p className="text-gray-500 text-sm">
                        Click or drag an image to upload
                      </p>
                    )}
                  </label>
                )}

                {/* Prompt Textarea */}
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  rows="3"
                  placeholder="Describe your dream scene... (e.g. A cyberpunk city at night with flying cars)"
                  className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-gray-300 focus:border-orange-400 outline-none resize-none"
                />

                {/* Preview (for inpainting input) */}
                {preview && (
                  <div className="w-full flex justify-center">
                    <div className="rounded-2xl overflow-hidden border border-white/10 shadow-lg bg-black/20 backdrop-blur-lg p-2 max-w-full">
                      <img
                        src={preview}
                        alt="preview"
                        className="w-full h-auto max-h-[500px] object-contain rounded-xl transition-all duration-300 hover:scale-[1.01]"
                      />
                    </div>
                  </div>
                )}

                {/* Generate Button */}
                <button
                  onClick={handleGenerate}
                  disabled={loading || !prompt}
                  className={`px-8 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 ${
                    loading
                      ? "bg-gray-700 cursor-not-allowed"
                      : "bg-orange-500 hover:bg-orange-600"
                  } text-white`}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Generating Magic...
                    </>
                  ) : (
                    "Generate Image"
                  )}
                </button>

                {/* Result Display */}
                {result && (
                  <div className="w-full mt-8 flex flex-col items-center gap-6">
                    <div className="rounded-2xl overflow-hidden border border-white/10 shadow-lg bg-black/20 backdrop-blur-lg p-2 max-w-full">
                      <img
                        src={result}
                        alt="result"
                        className="w-full h-auto max-h-[500px] object-contain rounded-xl transition-all duration-300 hover:scale-[1.01]"
                      />
                    </div>

                    <a
                      href={result}
                      download="generated.png"
                      className="px-6 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-medium transition-all"
                    >
                      ⬇️ Download Image
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
