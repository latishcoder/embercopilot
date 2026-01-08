import { useState } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-white py-32">
      <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20">
        
        {/* LEFT – TITLE */}
        <div>
          <h2 className="text-[40px] font-medium leading-tight">
            Frequently Asked
            <br />
            Questions
          </h2>
        </div>

        {/* RIGHT – ACCORDION */}
        <div className="space-y-2">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-b border-indigo-200 pb-6"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between text-left py-4"
              >
                <span className="text-[18px] font-medium text-gray-900">
                  {faq.question}
                </span>

                {/* Chevron */}
                <svg
                  className={`w-5 h-5 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>

              {/* Answer */}
              {openIndex === index && (
                <p className="text-[16px] text-gray-700 leading-relaxed mt-2 pr-10">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

/* FAQ DATA */
const faqs = [
  {
    question:
      "Does Ember integrate with my existing EHR, PMS, and payer systems?",
    answer:
      "Yes. Ember integrates with leading EHR, PMS, and payer systems using secure APIs and workflows designed to fit seamlessly into your existing infrastructure.",
  },
  {
    question: "What is the implementation timeline?",
    answer:
      "Most pilots are live within days. Full rollout timelines vary based on scope, integrations, and workflow complexity.",
  },
  {
    question: "Is Ember HIPAA-compliant? Will you sign a BAA?",
    answer:
      "Yes. Ember is HIPAA-compliant and signs BAAs. We also support SOC 2 and HITRUST-aligned security practices.",
  },
  {
    question: "What’s the ROI I can expect?",
    answer:
      "Customers typically see ROI within weeks through reduced denials, faster processing, and improved operational efficiency.",
  },
  {
    question: "How does Ember handle exceptions or errors?",
    answer:
      "Ember flags exceptions in real time, routes them to human review when needed, and continuously learns from outcomes to reduce future errors.",
  },
  {
    question: "Can Ember adapt to our unique workflows?",
    answer:
      "Yes. Ember is designed to learn and adapt to your workflows rather than forcing rigid processes.",
  },
  {
    question: "What level of partnership can we expect?",
    answer:
      "We work as an extension of your team, providing hands-on support from pilot through scale.",
  },
  {
    question: "How does Ember ensure its AI is safe and reliable?",
    answer:
      "Ember uses human-in-the-loop validation, continuous monitoring, and strict compliance controls to ensure reliability and safety.",
  },
];
