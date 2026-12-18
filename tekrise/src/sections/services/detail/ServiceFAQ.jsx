
import { useState, useId } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import { Plus, Minus } from "lucide-react";

const ServiceFAQ = ({ faqs = [] }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const reduceMotion = useReducedMotion();
  const faqId = useId();

  if (!faqs.length) return null;

  return (
    <section className="bg-surface py-20 md:py-28">

      <div className="max-w-4xl mx-auto px-6 lg:px-8">

        <div className="text-center mb-12">

          <span className="text-secondary text-xs sm:text-sm font-bold uppercase tracking-widest">
            06 — Common Questions
          </span>

          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary">

            Frequently Asked

            <span className="block text-secondary">
              Questions.
            </span>

          </h2>

          <p className="mt-5 text-body leading-relaxed">
            Find answers to common questions about
            our services and solutions.
          </p>

        </div>

        <div className="space-y-4">

          {faqs.map((faq, index) => {

            const isOpen = activeIndex === index;
            const questionId = `${faqId}-question-${index}`;
            const answerId = `${faqId}-answer-${index}`;

            return (
              <article
                key={faq.question}
                className={`overflow-hidden rounded-xl border bg-white transition-colors ${
                  isOpen
                    ? "border-secondary/40"
                    : "border-slate-200"
                }`}
              >

                <h3>

                  <button
                    id={questionId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() =>
                      setActiveIndex(
                        isOpen ? -1 : index
                      )
                    }
                    className="w-full flex items-center justify-between gap-5 p-5 sm:p-6 text-left cursor-pointer"
                  >

                    <span className="text-sm sm:text-base font-bold text-primary">
                      {faq.question}
                    </span>

                    <span className={`w-9 h-9 shrink-0 rounded-lg flex items-center justify-center transition-colors ${
                      isOpen
                        ? "bg-primary text-white"
                        : "bg-blue-50 text-secondary"
                    }`}>

                      {isOpen ? (
                        <Minus size={19} />
                      ) : (
                        <Plus size={19} />
                      )}

                    </span>

                  </button>

                </h3>

                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                >

                  <AnimatePresence initial={false}>

                    {isOpen && (

                      <motion.div
                        initial={{
                          height: reduceMotion ? "auto" : 0,
                          opacity: reduceMotion ? 1 : 0,
                        }}
                        animate={{
                          height: "auto",
                          opacity: 1,
                        }}
                        exit={{
                          height: reduceMotion ? "auto" : 0,
                          opacity: 0,
                        }}
                        transition={{
                          duration: reduceMotion ? 0 : 0.25,
                        }}
                        className="overflow-hidden"
                      >

                        <p className="px-5 sm:px-6 pb-6 text-sm sm:text-base text-body leading-[1.85]">

                          {faq.answer}

                        </p>

                      </motion.div>

                    )}

                  </AnimatePresence>

                </div>

              </article>
            );
          })}

        </div>

      </div>

    </section>
  );
};

export default ServiceFAQ;
