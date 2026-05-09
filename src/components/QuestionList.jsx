import { useState } from "react";
import QuestionCard from "./QuestionCard";

/**
 * QuestionList - Container for practical exercises
 * 
 * We're managing the accordion state here (openIndex) to ensure only one 
 * practical is expanded at a time, keeping the 'notebook' look organized.
 */
export default function QuestionList({ questions, accent, topic }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="practical-list">
      {questions.map((q, i) => (
        <QuestionCard
          key={i}
          question={q}
          index={i}
          accent={accent}
          topic={topic}
          isOpen={openIndex === i}
          onToggle={() => setOpenIndex(openIndex === i ? null : i)}
        />
      ))}
    </section>
  );
}