import ImageUploader from "./ImageUploader";
import "./App.css";

export default function App() {
  return (
    <div className="app-container">
      <h1>Scene Analysis Suite </h1>
      <div className="upload-section">
        <p>Upload an image and see the detected objects.</p>
      </div>
      <ImageUploader />
    </div>
  );
}
