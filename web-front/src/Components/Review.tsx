"use client";
import { useState } from "react";
import { ChevronUp, ChevronDown, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Reviews() {
  const reviews = [
    {
      name: "Ali Khan",
      text: "Promptivia built our platform with precision and creativity — delivering on time and exceeding our expectations.",
      context:
        "Promptivia turns bold ideas into reliable platforms with precision, creativity, and timely delivery.",
    },
    {
      name: "Sara Ahmed",
      text: "The team transformed our ideas into a fully functional app that our customers love. A fantastic collaboration!",
      context:
        "Promptivia transforms concepts into customer-loved applications, ensuring smooth collaboration throughout.",
    },
    {
      name: "John Smith",
      text: "Working with Promptivia was seamless. Their AI-driven solutions saved us hours of manual work every week.",
      context:
        "Promptivia brings seamless AI-powered automation that boosts efficiency and saves valuable time.",
    },
    {
      name: "Sophia Lee",
      text: "From branding to mobile app development, everything was handled professionally with great attention to detail.",
      context:
        "Promptivia provides complete digital services — from branding to apps — with professionalism and detail.",
    },
  ];

  const [index, setIndex] = useState(0);

  const nextReview = () => setIndex((prev) => (prev + 1) % reviews.length);
  const prevReview = () =>
    setIndex((prev) => (prev - 1 + reviews.length) % reviews.length);

  return (
    <section className="bg-blue-950 text-white py-20 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* Left Column - Review + Arrows */}
        <div className="flex items-center justify-center md:justify-start pl-4">
          <div className="flex items-center gap-6">
            {/* Review Box */}
            <div className="relative bg-blue-900 rounded-lg p-6 w-80 h-56 shadow-lg flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="text-center"
                >
                  <p className="italic mb-4 text-gray-200">
                    "{reviews[index].text}"
                  </p>
                  <h4 className="font-bold text-white">
                    - {reviews[index].name}
                  </h4>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Arrow controls */}
            <div className="flex flex-col gap-4">
              <button
                onClick={prevReview}
                className="p-2 bg-blue-800 text-white rounded-full shadow hover:bg-blue-700 transition"
              >
                <ChevronUp size={20} />
              </button>
              <button
                onClick={nextReview}
                className="p-2 bg-blue-800 text-white rounded-full shadow hover:bg-blue-700 transition"
              >
                <ChevronDown size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column - Changing Context */}
        <div className="text-left md:pl-6">
          <h2 className="text-3xl md:text-4xl font-bold leading-snug">
            What our clients Love about our work
          </h2>

          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.4 }}
              className="mt-4 text-gray-300 text-lg max-w-xl"
            >
              {reviews[index].context}
            </motion.p>
          </AnimatePresence>

          <button className="mt-8 flex items-center gap-2 px-6 py-3 bg-blue-700 text-white rounded-full font-semibold hover:bg-blue-600 transition">
            View Client Review <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
