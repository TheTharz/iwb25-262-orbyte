import React, { useState } from "react";
import { getImageUrl, uploadImage } from "../utils/functions";

const ImageTest: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [publicId, setPublicId] = useState<string | null>(null);
  const [format, setFormat] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    try {
      const result = await uploadImage(file);
      console.log(result);
      setImageUrl(result.url);
      setPublicId(result.public_id);
      setFormat(result.format);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleFetch = () => {
    if (publicId && format) {
      const url = getImageUrl(publicId, format);
      setImageUrl(url);
    }
  };

  return (
    <div className="p-6 flex flex-col items-center space-y-4">
      <h1 className="text-2xl font-bold">Cloudinary Image Test</h1>

      <input type="file" onChange={handleFileChange} />

      <button
        onClick={handleUpload}
        disabled={loading}
        className="px-4 py-2 bg-blue-500 text-white rounded-md"
      >
        {loading ? "Uploading..." : "Upload"}
      </button>

      {publicId && format && (
        <div className="space-y-2">
          <p>
            <strong>Public ID:</strong> {publicId}
          </p>
          <p>
            <strong>Format:</strong> {format}
          </p>
          <button
            onClick={handleFetch}
            className="px-4 py-2 bg-green-500 text-white rounded-md"
          >
            Fetch Again
          </button>
        </div>
      )}

      {imageUrl && (
        <div>
          <h2 className="text-lg font-semibold">Preview:</h2>
          <img src={imageUrl} alt="Uploaded" className="mt-2 w-64 rounded-md shadow-md" />
        </div>
      )}
    </div>
  );
};

export default ImageTest;
