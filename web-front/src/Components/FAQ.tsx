"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "What services does Promptivia provide?", a: "We provide web, app, AI, design, and automation services." },
  { q: "Do you work with international clients or only in Pakistan?", a: "We serve clients worldwide, not just in Pakistan." },
  { q: "How much does a project cost?", a: "It depends on the scope and complexity of the project." },
  { q: "How long will it take to complete my project?", a: "Timelines vary depending on requirements and scale." },
  { q: "Do you only work with large companies?", a: "We work with startups, SMEs, and enterprises alike." },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-16 px-6 text-center">
      <h2 className="text-2xl font-bold mb-10">Frequently Asked Questions</h2>
      <div className="max-w-2xl mx-auto space-y-6 text-left">
        {faqs.map((item, idx) => (
          <div key={idx} className="border-b pb-4">
            <button
              className="flex w-full justify-between items-center text-lg font-medium text-sky-600"
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
            >
              <span>{String(idx + 1).padStart(2, "0")} {item.q}</span>
              <ChevronDown className={`w-5 h-5 transition-transform ${openIndex === idx ? "rotate-180" : ""}`} />
            </button>
            {openIndex === idx && <p className="mt-3 text-gray-700">{item.a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
