import React from "react";

const ImagePreview = ({ image, error }) => {
  if (error) return <p className="text-red-500">{error}</p>;
  if (!image) return null;

  return (
    <div className="mt-6">
      <img
        src={image}
        alt="Generated tattoo"
        className="rounded-xl shadow-md max-w-full"
      />
    </div>
  );
};

export default ImagePreview;
