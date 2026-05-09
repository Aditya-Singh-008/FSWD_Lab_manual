import { useState } from "react";
import Sidebar from "./components/Sidebar"; // This component acts as our top navigation
import QuestionList from "./components/QuestionList";
import BackgroundRibbons from "./components/BackgroundRibbons";
import { htmlQuestions } from "./data/htmlQuestions";

import { cssQuestions } from "./data/cssQuestions";
import { jsQuestions } from "./data/jsQuestions";
import { phpQuestions } from "./data/phpQuestions";
import { reactQuestions } from "./data/reactQuestions";

// Mapping our topics to specific manual metadata
const labTopics = {
  html: { label: "HTML5 Fundamentals", questions: htmlQuestions, accent: "var(--theme-html)" },
  css: { label: "Advanced Styling", questions: cssQuestions, accent: "var(--theme-css)" },
  js: { label: "Logic & Scripts", questions: jsQuestions, accent: "var(--theme-js)" },
  php: { label: "Server Logic", questions: phpQuestions, accent: "var(--theme-php)" },
  react: { label: "Modern Interfaces", questions: reactQuestions, accent: "var(--theme-react)" },
};

export default function App() {
  const [activeTopic, setActiveTopic] = useState("html");
  const currentSubject = labTopics[activeTopic];

  return (
    <div className="app-viewport">
      <BackgroundRibbons />
      {/* 
        The Sidebar file was originally a sidebar, but it's now repurposed as a 
        top navigation to keep the existing file structure.
      */}
      <Sidebar 
        activeTopic={activeTopic} 
        setActiveTopic={setActiveTopic} 
        topicMap={labTopics} 
      />
      
      <main className="content-container">
        <header className="lab-header">
          <p className="lab-meta-info">
            Practical Record &bull; PCS-693 &bull; FSWD Lab
          </p>
          <h1 style={{ color: currentSubject.accent }}>
            {currentSubject.label}
          </h1>
          <p className="lab-meta-info" style={{ fontStyle: 'normal', marginTop: '4px' }}>
            Documenting {currentSubject.questions.length} practical exercises in this module.
          </p>
        </header>

        <QuestionList
          questions={currentSubject.questions}
          accent={currentSubject.accent}
          topic={activeTopic}
        />
      </main>
    </div>
  );
}