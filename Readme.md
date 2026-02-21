# Object Detection Web Application

A full-stack web application that detects and identifies objects in images using a deep learning model.  
The application allows users to upload images or capture them via a webcam and returns detected objects with bounding boxes and labels.

## Features

- Upload images for object detection
- Real-time object detection using webcam
- Displays detected objects with labels
- History section to view previously analyzed images

## Tech Stack

### Frontend

- React.js
- HTML5, CSS3
- JavaScript (ES6+)

### Backend

- Python
- Flask
- OpenCV
- Deep Learning Model (YOLO)

## Project Structure

```bash
Object_Count/
├── object_count_backend/
│   ├── models/
│   │   └── yolov8n.pt
│   ├── utils/
│   ├── main.py
│   └── requirements.txt
│
├── object-count-frontend/
│   ├── public/
│   ├── src/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── README.md
│
├── .gitignore
└── README.md

```

## Installation & Setup

### 1.Clone the repository

- git clone https://github.com/ganavlikhita19/Scene-Analysis-suit.git
- cd object_count

### 2.Backend Setup

- cd object_count_backend
- pip install -r requirements.txt
- python -m uvicorn main:app --reload

### 3.Frontend Setup

- cd object-count-frontend
- npm install
- npm run dev

### 4. Sample Ouptut

- Describe the object and its count

```bash
|Person – 1|
|Car – 1 |
|Dog – 2 |
```

### 4.API Response

- Request: Image file
- Response: JSON containing detected objects and coordinates

#### Sequence Diagram(How It Works)

```mermaid
sequenceDiagram
    participant U as User
    participant F as React Frontend
    participant B as FastAPI Backend
    participant M as YOLO Model

    U->>F: Upload Image
    F->>B: POST /detect
    B->>M: Run Inference
    M-->>B: Detection Results
    B-->>F: JSON Response
    F-->>U: Display Bounding Boxes

```
