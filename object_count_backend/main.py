from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from utils.detect import run_detection 

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Object Detection Backend Running"}

@app.post("/detect")
async def detect_object(file: UploadFile = File(...)):
    """
    Receives image file (upload or webcam),
    runs detection, returns counts and annotated image.
    """
    counts, annotated_base64 = run_detection(file)
    return {
        "counts": counts,
        "annotated_image": annotated_base64
    }
