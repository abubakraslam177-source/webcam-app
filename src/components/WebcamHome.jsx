import React, { useCallback, useRef, useState } from "react";
import Webcam from "react-webcam";

function WebcamHome() {
  const [photos, setPhotos] = useState([]);
  const [preview, setPreview] = useState(null);
  const webcamRef = useRef(null);

  const capture = useCallback(() => {
    const img = webcamRef.current.getScreenshot();
    if (img) {
      setPreview(img);
    }
  }, [webcamRef]);

  const savePhoto = () => {
    setPhotos((prev) => [...prev, preview]);
    setPreview(null);
  };

  const retake = () => {
    setPreview(null);
  };

  return (
    <div style={{ display: "flex", gap: "20px" }}>
    
      <div>
        <h1>Webcam</h1>

        {preview ? (
          <img
            src={preview}
            alt="preview"
            style={{ borderRadius: "8px", width: "500px", height: "380px" }}
          />
        ) : (
          <Webcam
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            style={{ borderRadius: "8px", width: "500px", height: "380px" }}
          />
        )}

        <div style={{ marginTop: "15px" }}>
          {preview ? (
            <>
              <button type="button" onClick={savePhoto}>
                Save Photo
              </button>
              <button type="button" onClick={retake} style={{ marginLeft: "10px" }}>
                Retake
              </button>
            </>
          ) : (
            <button type="button" onClick={capture}>
              Take Photo
            </button>
          )}
        </div>
      </div>

    
      <div>
        <h2>Captured Photos</h2>
        {photos.length === 0 ? (
          <p>No photos taken yet</p>
        ) : (
          photos.map((photo, index) => (
            <img
            
              src={photo}
              style={{
                width: "200px",
                marginBottom: "10px",
                borderRadius: "8px",
                display: "block",
              }}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default WebcamHome;
