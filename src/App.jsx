import React from "react";
import { Routes, Route } from "react-router-dom";  // ✅ import these
import LandingPage from "./pages/LandingPage";
import GeneratePage from "./pages/GeneratePage";
import Header from "./components/Header";

const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/generate" element={<GeneratePage />} />
      </Routes>
      {/* <div className="text-4xl text-red-500 font-bold">
  🚀 Tailwind is working!
</div> */}

    </>
  );
};

export default App;
