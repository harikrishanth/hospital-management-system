import { useRef, useState } from "react";

// Drag-drop upload used in Patients, EHR, Lab report screens.
export default function FileUploader({ onFilesSelected, accept, multiple = true, hint = "Drag & drop files here, or click to browse" }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState([]);

  function handleFiles(fileList) {
    const next = Array.from(fileList || []);
    setFiles(next);
    onFilesSelected?.(next);
  }

  return (
    <div>
      <div
        className={`uploader${dragging ? " dragging" : ""}`}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
      >
        <div>📤 {hint}</div>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          hidden
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>
      {files.length > 0 && (
        <ul className="uploader-file-list">
          {files.map((file, i) => (
            <li key={i}>
              <span>{file.name}</span>
              <span>{Math.ceil(file.size / 1024)} KB</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
