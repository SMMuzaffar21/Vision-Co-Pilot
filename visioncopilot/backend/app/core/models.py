from ultralytics import YOLO
from transformers import BlipProcessor, BlipForConditionalGeneration, pipeline
from googletrans import Translator
import torch

print("🔹 Loading core VisionCopilot models...")

# YOLOv8
yolo_model = YOLO("yolov8n.pt")

# BLIP
caption_processor = BlipProcessor.from_pretrained("Salesforce/blip-image-captioning-base")
caption_model = BlipForConditionalGeneration.from_pretrained("Salesforce/blip-image-captioning-base")

# Translator
translator = Translator()

# Document AI pipelines
classifier = pipeline("text-classification", model="microsoft/deberta-v3-base")
ner_pipeline = pipeline("ner", model="dslim/bert-base-NER", grouped_entities=True)

print("✅ Models loaded successfully.")

__all__ = ["yolo_model", "caption_processor", "caption_model", "translator", "classifier", "ner_pipeline"]
