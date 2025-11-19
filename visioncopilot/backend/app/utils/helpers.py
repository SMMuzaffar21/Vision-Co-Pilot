import numpy as np
import easyocr

def make_json_serializable(obj):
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

def get_ocr_reader(langs=None):
    if langs is None:
        langs = ['en']
    latin, cjk = [], []
    for lang in langs:
        if lang in ['ch_sim', 'ch_tra', 'ja', 'ko']:
            cjk.append(lang)
        else:
            latin.append(lang)

    if cjk:
        print(f"🔹 Loading CJK OCR model for {cjk}")
        return easyocr.Reader(['en'] + cjk, gpu=False)
    else:
        print(f"🔹 Loading Latin OCR model for {latin}")
        return easyocr.Reader(latin or ['en'], gpu=False)
