import React, { useState } from "react";
import { Send } from "lucide-react";

const IdeaForm = ({ onGenerate }) => {
  const [val, setVal] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const idea = val.trim();
    if (!idea) return;
    onGenerate(idea);
    setVal(""); // clear input
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-3">
      <input
        type="text"
        value={val}
        onChange={(e) => setVal(e.target.value)}
        placeholder="Minimalist phoenix with geometric wings"
        className="flex-1 border rounded-xl px-4 py-3 focus:ring-2 focus:ring-red-500 outline-none"
      />
      <button
        type="submit"
        className="inline-flex items-center gap-2 justify-center bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl font-semibold shadow-sm"
      >
        <Send className="w-4 h-4" /> Generate
      </button>
    </form>
  );
};

export default IdeaForm;
