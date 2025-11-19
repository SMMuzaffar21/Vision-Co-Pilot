import { useState, useRef, useEffect } from "react";
import { Smile, ArrowLeft, Loader2, Camera, Image as ImageIcon } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/header/Header";
import ThreeBackground from "../components/ThreeBackground";
import Footer from "../components/footer/Footer";

export default function FaceAnalysisPage() {
  const [mode, setMode] = useState("upload"); // "upload" | "camera"
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [annotatedImg, setAnnotatedImg] = useState(null);
  const [loading, setLoading] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // 🎥 Start camera when mode = "camera"
  useEffect(() => {
    if (mode === "camera") {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [mode]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;
      setCameraActive(true);
    } catch (err) {
      console.error("Camera access denied:", err);
      alert("Unable to access camera. Please allow permissions.");
    }
  };

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      videoRef.current.srcObject.getTracks().forEach((track) => track.stop());
    }
    setCameraActive(false);
  };

  const handleFileChange = (e) => {
    const uploaded = e.target.files[0];
    setFile(uploaded);
    setPreview(URL.createObjectURL(uploaded));
  };

  // 📸 Capture snapshot from camera
  const handleCapture = () => {
    if (!videoRef.current) return;
    const canvas = canvasRef.current;
    const video = videoRef.current;
    const context = canvas.getContext("2d");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob((blob) => {
      const capturedFile = new File([blob], "captured.jpg", { type: "image/jpeg" });
      setFile(capturedFile);
      setPreview(URL.createObjectURL(capturedFile));
      stopCamera();
    }, "image/jpeg");
  };

  // 🧠 Send image to backend
  const handleAnalyze = async () => {
    if (!file) return alert("Please provide an image first.");
    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/face-analysis", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);

      setResult(data.faces);
      setAnnotatedImg(`http://127.0.0.1:8000${data.annotated_image}`);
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
                <Smile className="w-9 h-9 text-blue-400" />
                <span>Face Analysis</span>
              </h1>
              <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
                Upload or capture an image to analyze faces, emotions, age, and gender using AI.
              </p>
            </div>

            {/* Upload Card */}
            <div className="relative p-10 rounded-3xl border border-white/10 bg-white/10 backdrop-blur-2xl shadow-[0_0_40px_-10px_rgba(59,130,246,0.4)] hover:border-blue-500/40 transition-all max-w-2xl mx-auto">
              {/* Mode Toggle */}
              <div className="flex justify-center mb-6 gap-4">
                <button
                  onClick={() => setMode("upload")}
                  className={`flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-semibold transition-all ${
                    mode === "upload"
                      ? "bg-blue-600 text-white"
                      : "bg-white/10 hover:bg-white/20 text-gray-300"
                  }`}
                >
                  <ImageIcon className="w-4 h-4" /> Upload
                </button>
                <button
                  onClick={() => setMode("camera")}
                  className={`flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-semibold transition-all ${
                    mode === "camera"
                      ? "bg-blue-600 text-white"
                      : "bg-white/10 hover:bg-white/20 text-gray-300"
                  }`}
                >
                  <Camera className="w-4 h-4" /> Camera
                </button>
              </div>

              <div className="flex flex-col items-center gap-6">
                {/* Upload Mode */}
                {mode === "upload" && (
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
                )}

                {/* Camera Mode */}
                {mode === "camera" && (
                  <div className="w-full flex flex-col items-center space-y-4">
                    {!preview && (
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        className="rounded-2xl border border-white/10 shadow-lg bg-black/20 max-h-[400px] w-full object-cover"
                      />
                    )}
                    <canvas ref={canvasRef} className="hidden" />
                    <button
                      onClick={handleCapture}
                      disabled={!cameraActive}
                      className="px-8 py-3 rounded-xl font-semibold bg-blue-600 hover:bg-blue-700 transition-all"
                    >
                      Capture Photo
                    </button>
                  </div>
                )}

                {/* Image Preview */}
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

                {/* Button */}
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
                      Analyzing...
                    </>
                  ) : (
                    "Analyze Face"
                  )}
                </button>

                {/* Annotated Result Image */}
                {annotatedImg && (
                  <div className="mt-10 w-full">
                    <h3 className="text-lg font-semibold text-blue-400 mb-3 text-left">
                      Annotated Result
                    </h3>
                    <div className="rounded-2xl overflow-hidden border border-white/10 shadow-lg bg-black/20 p-2 backdrop-blur-lg">
                      <img
                        src={annotatedImg}
                        alt="Face Analysis Result"
                        className="w-full h-auto max-h-[500px] object-contain rounded-xl"
                      />
                    </div>
                  </div>
                )}

                {/* Analysis Text Results */}
                {result && (
                  <div className="mt-8 w-full text-left">
                    <h3 className="text-lg font-semibold text-blue-400 mb-3">
                      Detected Faces
                    </h3>
                    <div className="space-y-4">
                      {result.map((face, i) => (
                        <div
                          key={i}
                          className="p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all duration-300"
                        >
                          <p>
                            <b className="text-blue-400">Emotion:</b>{" "}
                            {face.dominant_emotion}
                          </p>
                          <p>
                            <b className="text-blue-400">Gender:</b>{" "}
                            {face.dominant_gender}
                          </p>
                          <p>
                            <b className="text-blue-400">Age:</b> {face.age}
                          </p>
                        </div>
                      ))}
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
