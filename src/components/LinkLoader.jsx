import React from "react";

const LinkLoader = ({ label = "Generating..." }) => {
  return (
    <div className="mt-6 flex items-center justify-center">
      <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-indigo-600"></div>
      <span className="ml-3 text-indigo-600 font-medium">{label}</span>
    </div>
  );
};

export default LinkLoader;
