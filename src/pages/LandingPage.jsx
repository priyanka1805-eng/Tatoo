import { motion } from "framer-motion";
import { nav } from "framer-motion/client";
import { useNavigate } from "react-router-dom";
useNavigate

const LandingPage = () => {
    const navigate=useNavigate();
  return (
    <main className="text-center mt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration:0.30}}
      >
        <h1 className="text-3xl font-bold mb-4">
          AI{" "}
          <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
            Tatoo
          </span>{" "}
          Generator ✨
        </h1>
        <p className="text-lg text-gray-700">
          Create unique tattoo ideas 🎨, explore your creativity 💡, and make your
          style stand out 🌟. Simple, fast, and fun 🚀.
        </p>

        <div className="mt-8">
          <button className="inline-flex bg-indigo-600 hover:bg-indigo-700 text-white font-semibold 
          px-6 py-3 rounded-xl shadow-md"
          onClick={()=>navigate("/generate")}>
            CLICK TO GENERATE
          </button>
        </div>
       <motion.div
       initial={{ opacity: 0, y:0.97}}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay:0.15,duration:0.4}}>
  <div className="aspect-[4/2] rounded-xl bg-gradient-to-br from-indigo-50 to-pink-50 grid place-items-center mt-20 p-6">
    <div className="text-center">
      <div className="text-7xl mb-3">
        ✏️🖌️✨
      </div>
      <p className="text-gray-600">
        Your AI-Designed Tatoo will be generating like this 🎨💡
      </p>
    </div>
    <p className="mt-10 text-sm text-gray-500">
      Built with React + Tailwind + OpenRouter by Priyaaaa (style by her) 💖
    </p>
  </div>
</motion.div>

      </motion.div>
    </main>
  );
};

export default LandingPage;
