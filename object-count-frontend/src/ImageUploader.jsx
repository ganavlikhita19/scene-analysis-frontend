import React, { useState, useRef } from "react";
import Webcam from "react-webcam";
import "./ImageUploader.css";

const BACKEND_URL = "http://localhost:8000/detect";

export default function ImageUploader() {
  const [file, setFile] = useState(null);
  const [annotatedBase64, setAnnotatedBase64] = useState(null);
  const [counts, setCounts] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [webcamOpen, setWebcamOpen] = useState(false);
  const [history, setHistory] = useState([]);

  const webcamRef = useRef(null);

  const captureWebcamImage = () => {
    const imageSrc = webcamRef.current.getScreenshot();

    fetch(imageSrc)
      .then((res) => res.blob())
      .then((blob) => {
        const file = new File([blob], "webcam_capture.png", {
          type: "image/png",
        });
        setFile(file);
        setAnnotatedBase64(null);
        setCounts({});
        setWebcamOpen(false);
      });
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setAnnotatedBase64(null);
    setCounts({});
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError("Please upload or capture an image first.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const fd = new FormData();
      fd.append("file", file);

      const res = await fetch(BACKEND_URL, {
        method: "POST",
        body: fd,
      });

      if (!res.ok) throw new Error(await res.text());

      const data = await res.json();

      if (data.annotated_image) {
        const base64Img = "data:image/png;base64," + data.annotated_image;
        setAnnotatedBase64(base64Img);

        const newHistoryItem = {
          id: Date.now(),
          img: base64Img,
          time: new Date().toLocaleString(),
        };

        setHistory((prev) => [...prev, newHistoryItem]);
      }

      setCounts(data.counts || {});
    } catch (err) {
      setError(err.message);
    }

    setLoading(false);
  };

  const deleteHistoryItem = (id) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        maxWidth: "1000px",
        margin: "auto",
        textAlign: "center",
      }}
      className="uploader"
    >
      <button className="webcam-btn" onClick={() => setWebcamOpen(true)}>
        Open Webcam
      </button>
      {webcamOpen && (
        <div className="webcam-container">
          <Webcam
            ref={webcamRef}
            screenshotFormat="image/png"
            videoConstraints={{ facingMode: "user" }}
          />
          <button onClick={captureWebcamImage}>Capture</button>
          <button onClick={() => setWebcamOpen(false)}>Close</button>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <input type="file" accept="image/*" onChange={handleFileChange} />
        <button
          style={{
            backgroundColor: "#0288d1",
            color: "#fff",
            padding: "10px 20px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
          type="submit"
          disabled={loading}
        >
          {loading ? "Detecting..." : "Upload / Detect"}
        </button>
      </form>
      {error && <div className="error">Error: {error}</div>}

      <div
        style={{ display: "flex", gap: "20px", marginTop: "20px" }}
        className="result-layout"
      >
        <div
          style={{
            flex: 1,
            backgroundColor: "#f9f9f9",
            padding: "20px",
            borderRadius: "12px",
          }}
          className="result-section"
        >
          {annotatedBase64 ? (
            <img
              src={annotatedBase64}
              alt="Detected"
              className="result-image"
            />
          ) : (
            <div className="placeholder">Annotated image will appear here</div>
          )}

          <div className="counts">
            <h3>Object Counts</h3>
            {Object.keys(counts).length === 0 ? (
              <div>No objects detected</div>
            ) : (
              <ul>
                {Object.entries(counts).map(([cls, cnt]) => (
                  <li key={cls}>
                    <strong>{cls}</strong>: {cnt}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <div
          style={{
            flex: 1,
            backgroundColor: "#81d4fa",
            padding: "20px",
            borderRadius: "12px",
            maxHeight: "600px",
            overflowY: "auto",
            textAlign: "center",
          }}
          className="history-container"
        >
          <h3>History</h3>
          <div className="history-list">
            {history.map((item) => (
              <div key={item.id} className="history-item">
                <img src={item.img} alt="History item" />
                <p>
                  <strong>Time:</strong> {item.time}
                </p>
                <button onClick={() => deleteHistoryItem(item.id)}>
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
