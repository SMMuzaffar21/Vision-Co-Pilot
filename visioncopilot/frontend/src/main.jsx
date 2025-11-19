import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter, Routes, Route } from "react-router-dom";
import App from "./App.jsx";
import ObjectDetectionPage from "./pages/ObjectDetectionPage.jsx";
import ImageCaptioningPage from "./pages/ImageCaptioningPage.jsx";
import OCRPage from "./pages/OCRPage.jsx";
import MultilingualVisionPage from "./pages/MultilingualVisionPage.jsx";
import FaceAnalysisPage from "./pages/FaceAnalysisPage.jsx";
import DocumentAIPage from "./pages/DocumentAIPage";
import GenerativeVision from "./pages/GenerativeVision";


import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <HashRouter basename="/">
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/object-detection" element={<ObjectDetectionPage />} />
        <Route path="/image-captioning" element={<ImageCaptioningPage />} />
        <Route path="/ocr" element={<OCRPage />} />
        <Route path="/multilingual-vision" element={<MultilingualVisionPage />} />
        <Route path="/face-analysis" element={<FaceAnalysisPage />} />
        <Route path="/document-ai" element={<DocumentAIPage />} />
        <Route path="/generative-vision" element={<GenerativeVision />} />
      </Routes>
    </HashRouter>
  </React.StrictMode>
);
