import { useState } from "react";
import { FileText, ArrowLeft, Loader2, Code2, AlignLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/header/Header";
import ThreeBackground from "../components/ThreeBackground";
import Footer from "../components/footer/Footer";

export default function DocumentAIPage() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [viewMode, setViewMode] = useState("text"); // 🧩 "text" or "json"

  const handleFileChange = (e) => {
    const uploaded = e.target.files[0];
    setFile(uploaded);
    setPreview(URL.createObjectURL(uploaded));
  };

  const handleAnalyze = async () => {
    if (!file) return alert("Please upload a document image first.");
    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/document-ai", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (data.error) throw new Error(data.error);
      setResult(data);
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
                <FileText className="w-9 h-9 text-blue-400" />
                <span>Document AI</span>
              </h1>
              <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
                Upload a document image (invoice, receipt, ID, etc.) and let VisionCopilot
                extract key information automatically.
              </p>
            </div>

            {/* Upload Card */}
            <div className="relative p-10 rounded-3xl border border-white/10 bg-white/10 backdrop-blur-2xl shadow-[0_0_40px_-10px_rgba(59,130,246,0.4)] hover:border-blue-500/40 transition-all max-w-2xl mx-auto">
              <div className="flex flex-col items-center gap-6">
                {/* File Upload */}
                <label
                  htmlFor="file"
                  className="w-full cursor-pointer border border-dashed border-gray-500/40 rounded-xl p-6 hover:border-blue-400/60 transition-all bg-white/5"
                >
                  <input
                    id="file"
                    type="file"
                    accept="image/*,application/pdf"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  {file ? (
                    <p className="text-gray-300 text-sm truncate">
                      📄 {file.name}
                    </p>
                  ) : (
                    <p className="text-gray-500 text-sm">
                      Click or drag a document to upload
                    </p>
                  )}
                </label>

                {/* Preview */}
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

                {/* Analyze Button */}
                <button
                  onClick={handleAnalyze}
                  disabled={!file || loading}
                  className={`px-8 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 ${
                    loading
                      ? "bg-gray-700 cursor-not-allowed"
                      : "bg-blue-600 hover:bg-blue-700"
                  } text-white`}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Analyzing Document...
                    </>
                  ) : (
                    "Analyze Document"
                  )}
                </button>

                {/* View Mode Toggle */}
                {result && (
                  <div className="flex justify-center items-center gap-4 mt-6">
                    <button
                      onClick={() => setViewMode("text")}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        viewMode === "text"
                          ? "bg-blue-600 text-white"
                          : "bg-white/5 text-gray-400 hover:bg-white/10"
                      }`}
                    >
                      <AlignLeft className="w-4 h-4" /> Text
                    </button>
                    <button
                      onClick={() => setViewMode("json")}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        viewMode === "json"
                          ? "bg-blue-600 text-white"
                          : "bg-white/5 text-gray-400 hover:bg-white/10"
                      }`}
                    >
                      <Code2 className="w-4 h-4" /> JSON
                    </button>
                  </div>
                )}

                {/* Result Display */}
                {result && (
                  <div className="mt-10 text-left w-full space-y-6">
                    {viewMode === "text" ? (
                      <>
                        <div className="p-5 bg-white/5 border border-white/10 rounded-2xl">
                          <h3 className="text-lg font-semibold text-blue-400 mb-2">
                            Document Type
                          </h3>
                          <p className="text-gray-300">
                            {result.document_type || "Unknown"}
                          </p>
                        </div>

                        <div className="p-5 bg-white/5 border border-white/10 rounded-2xl">
                          <h3 className="text-lg font-semibold text-blue-400 mb-2">
                            Extracted Key Fields
                          </h3>
                          {Object.keys(result.key_fields || {}).length > 0 ? (
                            <ul className="space-y-2">
                              {Object.entries(result.key_fields).map(([key, value]) => (
                                <li key={key}>
                                  <span className="text-blue-400 font-semibold">
                                    {key}:
                                  </span>{" "}
                                  <span className="text-gray-300">{value}</span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="text-gray-400">No key fields detected.</p>
                          )}
                        </div>

                        <details className="bg-white/5 border border-white/10 rounded-2xl p-5 text-gray-300">
                          <summary className="text-blue-400 font-semibold cursor-pointer">
                            Full Extracted Text
                          </summary>
                          <pre className="whitespace-pre-wrap mt-3 text-sm">
                            {result.full_text || "No text found."}
                          </pre>
                        </details>
                      </>
                    ) : (
                      <div className="p-5 bg-white/5 border border-white/10 rounded-2xl overflow-x-auto">
                        <h3 className="text-lg font-semibold text-blue-400 mb-2">
                          JSON Output
                        </h3>
                        <pre className="text-sm text-gray-300 whitespace-pre-wrap">
                          {JSON.stringify(result, null, 2)}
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
