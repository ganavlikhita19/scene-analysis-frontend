from ultralytics import YOLO
from PIL import Image
import io
import base64


model = YOLO("models/yolov8n.pt")

def run_detection(image_file):
    """
    Accepts FastAPI UploadFile (from upload or webcam capture),
    returns counts and annotated image in Base64.
    """
    image = Image.open(image_file.file).convert("RGB")

    results = model(image)[0]

    counts = {}
    for box in results.boxes:
        cls_id = int(box.cls)
        cls_name = results.names[cls_id]
        counts[cls_name] = counts.get(cls_name, 0) + 1

    annotated = results.plot() 
    img_pil = Image.fromarray(annotated)
    buffer = io.BytesIO()
    img_pil.save(buffer, format="PNG")
    annotated_base64 = base64.b64encode(buffer.getvalue()).decode("utf-8")

    return counts, annotated_base64
