import React, { useState } from "react";
import IdeaForm from "../components/IdeaForm";
import ImagePreview from "../components/ImagePreview";
import LinkLoader from "../components/LinkLoader"; // loader component

const GeneratePage = () => {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

const handleGenerate=async (prompt)=>{
  try{
    setLoading(true);
    setError("");

    setImage(null);


    //openrouter call
    const resp=await fetch('https://openrouter.ai/api/v1/chat/completions', {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
    'HTTP-Referer': 'http://localhost:5173', // Optional. Site URL for rankings on openrouter.ai.
    'X-Title': 'TATOO GENERATOR', // Optional. Site title for rankings on openrouter.ai.
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    model: 'google/gemini-2.5-flash-image-preview',
    messages: [
      {
        role: 'user',
        content: `CREATE A unique tatoo design based onthis idea
        "${prompt}".The tatoo style should be clean,high contrast and suitable
        for body ink.prefer black and white with  detailed line art shading and avoid 
        text and backgrounds`,
      },
    ],
    moadalities:["image","text"]
  }),
});

const text=await resp.text();

    //google/gemini-2.5-flash-image-preview
}
catch(err){
  console.error(err)
  setError("failed to generate umage.")
}finally{}
}
  
  return (
    <main className="max-w-5xl mx-auto px-6 py-6">
      <IdeaForm onGenerate={handleGenerate} />

      <div className="mt-8">
        {loading && <LinkLoader label="✏️ Drawing your sketch..." />}
        {error && <p className="text-red-500">{error}</p>}
        {image && <ImagePreview image={image} />}
      </div>
    </main>
  );
};

export default GeneratePage;
