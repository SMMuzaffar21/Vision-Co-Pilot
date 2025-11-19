from fastapi import FastAPI, File, UploadFile, Form
from fastapi.responses import JSONResponse, FileResponse
from fastapi.middleware.cors import CORSMiddleware
from ultralytics import YOLO
from transformers import (
    BlipProcessor, 
    BlipForConditionalGeneration, 
    pipeline
)
from googletrans import Translator
from diffusers import StableDiffusionPipeline, StableDiffusionInpaintPipeline
from PIL import Image
from deepface import DeepFace
import easyocr
import tempfile
import numpy as np
import cv2
import io
import os
import torch

# ============================================================
# 🚀 FastAPI App Setup
# ============================================================
app = FastAPI(title="VisionCopilot API", version="2.0")

# --- CORS ---
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ============================================================
# 🔹 Model Initialization
# ============================================================
print("🔹 Loading models... (this may take a few seconds)")

# -------------------------
# 1️⃣ Set device FIRST
# -------------------------
device = "cuda" if torch.cuda.is_available() else "cpu"
print("🚀 Using device:", device)

# -------------------------
# 2️⃣ Load YOLO + BLIP + Others
# -------------------------
yolo_model = YOLO("yolov8n.pt")

caption_processor = BlipProcessor.from_pretrained("Salesforce/blip-image-captioning-base")
caption_model = BlipForConditionalGeneration.from_pretrained("Salesforce/blip-image-captioning-base")

translator = Translator()

# -------------------------
# 3️⃣ Load Stable Diffusion (FREE version)
# -------------------------
sd_model = StableDiffusionPipeline.from_pretrained(
    "runwayml/stable-diffusion-v1-5",
    torch_dtype=torch.float16 if device == "cuda" else torch.float32
).to(device)

# -------------------------
# 4️⃣ Load Inpainting Model
# -------------------------
inpaint_model = StableDiffusionInpaintPipeline.from_pretrained(
    "runwayml/stable-diffusion-inpainting",
    torch_dtype=torch.float16 if device == "cuda" else torch.float32
).to(device)

print("✅ Core models loaded successfully.")


# ============================================================
# 🧠 Helper Functions
# ============================================================

def get_ocr_reader(langs=None):
    """Dynamically select EasyOCR model set."""
    if langs is None:
        langs = ['en']

    latin_langs, cjk_langs = [], []
    for lang in langs:
        if lang in ['ch_sim', 'ch_tra', 'ja', 'ko']:
            cjk_langs.append(lang)
        else:
            latin_langs.append(lang)

    if len(cjk_langs) == 1:
        return easyocr.Reader(['en', cjk_langs[0]], gpu=False)
    if len(cjk_langs) > 1:
        return easyocr.Reader(['en', cjk_langs[0]], gpu=False)
    return easyocr.Reader(latin_langs or ['en'], gpu=False)


def make_json_serializable(obj):
    """Recursively convert NumPy types to native Python."""
    if isinstance(obj, dict):
        return {k: make_json_serializable(v) for k, v in obj.items()}
    elif isinstance(obj, list):
        return [make_json_serializable(i) for i in obj]
    elif isinstance(obj, (np.integer, np.int32, np.int64)):
        return int(obj)
    elif isinstance(obj, (np.floating, np.float32, np.float64)):
        return float(obj)
    else:
        return obj


# ============================================================
# 🌐 ROUTES
# ============================================================

@app.get("/api/hello")
def hello():
    return {"response": "Hello from VisionCopilot 👋"}


# ============================================================
# 🟦 Object Detection (YOLO)
# ============================================================
@app.post("/api/detect")
async def detect_objects(file: UploadFile = File(...)):
    contents = await file.read()
    np_img = np.frombuffer(contents, np.uint8)
    img = cv2.imdecode(np_img, cv2.IMREAD_COLOR)

    results = yolo_model(img)
    annotated_frame = results[0].plot()

    temp_file = tempfile.NamedTemporaryFile(delete=False, suffix=".jpg")
    cv2.imwrite(temp_file.name, annotated_frame)
    return FileResponse(temp_file.name, media_type="image/jpeg")


# ============================================================
# 🟨 Image Captioning (BLIP)
# ============================================================
@app.post("/api/caption")
async def generate_caption(file: UploadFile = File(...)):
    try:
        image_bytes = await file.read()
        image = Image.open(io.BytesIO(image_bytes)).convert("RGB")

        inputs = caption_processor(image, return_tensors="pt")
        out = caption_model.generate(**inputs, max_length=40)
        caption = caption_processor.decode(out[0], skip_special_tokens=True)
        return {"caption": caption}
    except Exception as e:
        print("⚠️ Caption error:", e)
        return {"error": "Failed to generate caption"}


# ============================================================
# 🟩 OCR (English)
# ============================================================
@app.post("/api/ocr")
async def extract_text(file: UploadFile = File(...)):
    try:
        image_bytes = await file.read()
        image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
        temp_path = "temp_ocr.jpg"
        image.save(temp_path)

        reader = get_ocr_reader(['en'])
        results = reader.readtext(temp_path, detail=0, paragraph=True)
        return {"text": "\n".join(results)}
    except Exception as e:
        print("⚠️ OCR error:", e)
        return {"error": "OCR extraction failed"}


# ============================================================
# 🌐 Multilingual OCR + Translation
# ============================================================
@app.post("/api/translate-ocr")
async def translate_ocr(file: UploadFile = File(...), target_lang: str = "en"):
    try:
        image_bytes = await file.read()
        image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
        temp_path = "temp_multilang.jpg"
        image.save(temp_path)

        reader = get_ocr_reader(['en', 'hi', 'ar', 'fr', 'es', 'de', 'ru', 'ja', 'ko', 'ch_sim'])
        results = reader.readtext(temp_path, detail=0)

        if not results:
            return {"error": "No text detected"}

        extracted_text = "\n".join(results)
        translated = translator.translate(extracted_text, dest=target_lang)
        return {
            "detected_text": extracted_text,
            "translated_text": translated.text,
            "target_language": target_lang
        }
    except Exception as e:
        print("⚠️ Translate OCR error:", e)
        return {"error": str(e)}


# ============================================================
# 🧑‍🦱 Face Analysis
# ============================================================
@app.post("/api/face-analysis")
async def analyze_face(file: UploadFile = File(...)):
    try:
        contents = await file.read()
        np_img = np.frombuffer(contents, np.uint8)
        img = cv2.imdecode(np_img, cv2.IMREAD_COLOR)

        analysis = DeepFace.analyze(img, actions=["age", "gender", "emotion"], enforce_detection=False)
        analysis = make_json_serializable(analysis)

        for face in analysis:
            region = face.get("region", {})
            x, y, w, h = region.get("x", 0), region.get("y", 0), region.get("w", 0), region.get("h", 0)
            cv2.rectangle(img, (x, y), (x + w, y + h), (255, 200, 0), 2)
            text = f"{face.get('dominant_emotion', '?')} | {face.get('dominant_gender', '?')} | {int(face.get('age', 0))}"
            cv2.putText(img, text, (x, y - 10), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 200, 0), 2)

        temp_file = tempfile.NamedTemporaryFile(delete=False, suffix=".jpg")
        cv2.imwrite(temp_file.name, img)

        return {"faces": analysis, "annotated_image": f"/download/{os.path.basename(temp_file.name)}"}
    except Exception as e:
        print("⚠️ Face analysis error:", e)
        return {"error": str(e)}


# ============================================================
# 🧾 Document AI
# ============================================================
@app.post("/api/document-ai")
async def document_ai(file: UploadFile = File(...)):
    try:
        image_bytes = await file.read()
        image = Image.open(io.BytesIO(image_bytes)).convert("RGB")

        reader = easyocr.Reader(['en'])
        results = reader.readtext(np.array(image), detail=0, paragraph=True)
        full_text = "\n".join(results)

        if not full_text.strip():
            return {"error": "No text detected"}

        classifier = pipeline("text-classification", model="microsoft/deberta-v3-base", truncation=True)
        doc_type_result = classifier(full_text[:512])
        document_type = doc_type_result[0]["label"]

        ner = pipeline("ner", model="dslim/bert-base-NER", grouped_entities=True)
        entities = ner(full_text[:1024])

        key_fields = {e["entity_group"]: e["word"] for e in entities}

        return {"document_type": document_type, "key_fields": key_fields, "full_text": full_text}
    except Exception as e:
        print("⚠️ Document AI error:", e)
        return {"error": str(e)}


# ============================================================
# 🎨 GENERATIVE VISION
# ============================================================

# 🖌 Text → Image
@app.post("/api/generate-image")
async def generate_image(prompt: str = Form(...)):
    try:
        result = sd_model(prompt).images[0]
        temp_file = tempfile.NamedTemporaryFile(delete=False, suffix=".png")
        result.save(temp_file.name)
        return FileResponse(temp_file.name)
    except Exception as e:
        print("⚠️ Image generation error:", e)
        return {"error": str(e)}


# 🧩 Inpainting (Image Editing)
@app.post("/api/inpaint")
async def inpaint_image(file: UploadFile = File(...), prompt: str = Form(...)):
    try:
        image_bytes = await file.read()
        init_image = Image.open(io.BytesIO(image_bytes)).convert("RGB").resize((512, 512))
        mask_image = Image.new("RGB", (512, 512), (0, 0, 0))  # optional
        result = inpaint_model(prompt=prompt, image=init_image, mask_image=mask_image).images[0]

        temp_file = tempfile.NamedTemporaryFile(delete=False, suffix=".png")
        result.save(temp_file.name)
        return FileResponse(temp_file.name)
    except Exception as e:
        print("⚠️ Inpainting error:", e)
        return {"error": str(e)}


# ============================================================
# 📦 Serve Generated Files
# ============================================================
@app.get("/download/{filename}")
def download_file(filename: str):
    path = os.path.join(tempfile.gettempdir(), filename)
    if os.path.exists(path):
        return FileResponse(path, media_type="image/jpeg")
    return {"error": "File not found"}
