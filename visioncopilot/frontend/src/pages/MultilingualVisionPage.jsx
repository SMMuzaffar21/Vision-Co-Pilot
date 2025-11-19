import { useState } from "react";
import { Globe, ArrowLeft, Copy, Loader2, Languages } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/header/Header";
import ThreeBackground from "../components/ThreeBackground";
import Footer from "../components/footer/Footer";

export default function MultilingualVisionPage() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [detectedText, setDetectedText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [loading, setLoading] = useState(false);
  const [targetLang, setTargetLang] = useState("en");

  const handleFileChange = (e) => {
    const uploaded = e.target.files[0];
    setFile(uploaded);
    setPreview(URL.createObjectURL(uploaded));
  };

  const handleTranslateOCR = async () => {
    if (!file) return alert("Please upload an image first.");
    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch(`http://127.0.0.1:8000/api/translate-ocr?target_lang=${targetLang}`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (data.error) return alert(data.error);

      setDetectedText(data.detected_text);
      setTranslatedText(data.translated_text);
    } catch (err) {
      console.error(err);
      alert("⚠️ Backend connection failed");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="relative w-full min-h-screen overflow-x-hidden bg-[#050510]">
      <div className="absolute inset-0 z-0">
        <ThreeBackground />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />

        <section className="flex-1 flex flex-col items-center justify-center text-white px-6 pt-32 pb-20">
          <div className="max-w-3xl w-full text-center space-y-10">
            {/* Back Link */}
            <div className="flex items-center justify-start">
              <Link
                to="/"
                className="flex items-center gap-2 text-gray-400 hover:text-green-400 transition-all text-sm md:text-base"
              >
                <ArrowLeft className="w-5 h-5" /> Back
              </Link>
            </div>

            {/* Title */}
            <div>
              <h1 className="text-4xl md:text-5xl font-bold flex items-center justify-center gap-3 mb-3">
                <Globe className="w-9 h-9 text-green-400" />
                <span>Multilingual Vision</span>
              </h1>
              <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
                Extract text from images in any language and automatically translate it.
              </p>
            </div>

            {/* Upload Card */}
            <div className="relative p-10 rounded-3xl border border-white/10 bg-white/10 backdrop-blur-2xl shadow-[0_0_40px_-10px_rgba(34,197,94,0.4)] hover:border-green-500/40 transition-all max-w-2xl mx-auto">
              <div className="flex flex-col items-center gap-6">
                {/* File Upload */}
                <label
                  htmlFor="file"
                  className="w-full cursor-pointer border border-dashed border-gray-500/40 rounded-xl p-6 hover:border-green-400/60 transition-all bg-white/5"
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
                      📄 {file.name}
                    </p>
                  ) : (
                    <p className="text-gray-500 text-sm">
                      Click or drag an image here to upload
                    </p>
                  )}
                </label>

                {/* Language Selector */}
                <div className="flex justify-center items-center gap-3">
                  <Languages className="w-5 h-5 text-green-400" />
                  <select
                    value={targetLang}
                    onChange={(e) => setTargetLang(e.target.value)}
                    className="px-4 py-2 bg-white/10 border border-white/10 rounded-lg text-sm text-white focus:outline-none"
                  >
                    <option value="en">English</option>
                    <option value="fr">French</option>
                    <option value="es">Spanish</option>
                    <option value="de">German</option>
                    <option value="hi">Hindi</option>
                    <option value="zh-cn">Chinese</option>
                    <option value="ar">Arabic</option>
                    <option value="ru">Russian</option>
                    <option value="ja">Japanese</option>
                    <option value="ko">Korean</option>
                  </select>
                </div>

                {preview && (
                  <div className="rounded-2xl overflow-hidden border border-white/10 shadow-lg bg-black/20 backdrop-blur-lg p-2 max-w-full">
                    <img
                      src={preview}
                      alt="preview"
                      className="w-full h-auto max-h-[400px] object-contain rounded-xl transition-all duration-300 hover:scale-[1.01]"
                    />
                  </div>
                )}

                {/* Button */}
                <button
                  onClick={handleTranslateOCR}
                  disabled={!file || loading}
                  className={`px-8 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 ${
                    loading
                      ? "bg-gray-700 cursor-not-allowed"
                      : "bg-green-600 hover:bg-green-700"
                  } text-white`}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    "Extract & Translate"
                  )}
                </button>

                {/* Text Results */}
                {(detectedText || translatedText) && (
                  <div className="w-full space-y-6 mt-8">
                    {detectedText && (
                      <div className="p-5 rounded-2xl bg-white/10 border border-white/10 shadow-lg relative">
                        <button
                          onClick={() => handleCopy(detectedText)}
                          className="absolute top-3 right-3 text-gray-400 hover:text-green-400 transition"
                        >
                          <Copy className="w-5 h-5" />
                        </button>
                        <h4 className="text-sm text-green-400 mb-2 font-semibold">Detected Text:</h4>
                        <pre className="text-sm text-gray-200 whitespace-pre-wrap text-left max-h-[200px] overflow-y-auto">
                          {detectedText}
                        </pre>
                      </div>
                    )}
                    {translatedText && (
                      <div className="p-5 rounded-2xl bg-white/10 border border-white/10 shadow-lg relative">
                        <button
                          onClick={() => handleCopy(translatedText)}
                          className="absolute top-3 right-3 text-gray-400 hover:text-green-400 transition"
                        >
                          <Copy className="w-5 h-5" />
                        </button>
                        <h4 className="text-sm text-green-400 mb-2 font-semibold">Translated Text:</h4>
                        <pre className="text-sm text-gray-200 whitespace-pre-wrap text-left max-h-[200px] overflow-y-auto">
                          {translatedText}
                        </pre>
                      </div>
                    )}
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
