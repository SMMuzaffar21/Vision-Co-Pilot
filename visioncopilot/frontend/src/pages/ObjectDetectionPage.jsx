import { useState } from "react";
import { Camera, ArrowLeft, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/header/Header";
import ThreeBackground from "../components/ThreeBackground";
import Footer from "../components/footer/Footer";

export default function ObjectDetectionPage() {
  const [file, setFile] = useState(null);
  const [resultImage, setResultImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleDetect = async () => {
    if (!file) return alert("Please select an image first.");

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/detect", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Detection failed");
      const blob = await res.blob();
      const imgUrl = URL.createObjectURL(blob);
      setResultImage(imgUrl);
    } catch (err) {
      console.error(err);
      alert("⚠️ Error connecting to backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full min-h-screen overflow-x-hidden bg-[#050510]">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        <ThreeBackground />
      </div>

      {/* Foreground Layers */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />

        {/* Main Section */}
        <section className="flex-1 flex flex-col items-center justify-center text-white px-6 pt-32 pb-20">
          <div className="max-w-3xl w-full text-center space-y-10">
            {/* Top bar */}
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
                <Camera className="w-9 h-9 text-blue-400" />
                <span>Object Detection</span>
              </h1>
              <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
                Upload an image and let VisionCopilot detect objects in real time using{" "}
                <span className="text-blue-400">Advanced AI</span> models.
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

                {/* Button */}
                <button
                  onClick={handleDetect}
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
                      Detecting...
                    </>
                  ) : (
                    "Run Detection"
                  )}
                </button>

                {/* Result */}
                {resultImage && (
                  <div className="mt-10 space-y-3">
                    <h3 className="text-lg font-medium text-blue-400">
                      Detection Result
                    </h3>
                    <div className="rounded-2xl overflow-hidden border border-white/10 shadow-lg">
                      <img
                        src={resultImage}
                        alt="Detection Result"
                        className="w-full max-h-[500px] object-contain"
                      />
                    </div>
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
