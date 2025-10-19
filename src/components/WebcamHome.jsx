// import React, { useCallback, useRef, useState } from 'react'
// import App from '../App'
// import Webcam from 'react-webcam'

// function WebcamHome() {
//   const[imgSrc,setImgSrc]=useState(null);
//   const webcamRef=useRef(null);
//   const capture=useCallback(()=>{
//     const abc=webcamRef.current.getScreenshot();
//     setImgSrc(abc);
//   },[webcamRef]);
//   const Retake=()=>{
//     setImgSrc(null);
//   }
//   return (
//     <div style={{ textAlign: "center" }}>
    
//       <h1>Webam</h1>
//       <div>
// {imgSrc?(<img src={imgSrc}  style={{  borderRadius: "8px" }}/>):( <Webcam ref={webcamRef}   style={{ borderRadius: "8px" }}/>)}</div>
// <div style={{ marginTop: "15px" }}>
// {imgSrc?( <button type='button' onClick={Retake}>Retake Photo</button>):(<button type='button' onClick={capture}> Take Photo</button>)}
// </div>      
      
  
//     </div>
//   )
// }

// export default WebcamHome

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
