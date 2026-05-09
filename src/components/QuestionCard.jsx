import { useState } from "react";
import { Light as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";
import js from "react-syntax-highlighter/dist/esm/languages/hljs/javascript";
import xml from "react-syntax-highlighter/dist/esm/languages/hljs/xml";
import css from "react-syntax-highlighter/dist/esm/languages/hljs/css";
import php from "react-syntax-highlighter/dist/esm/languages/hljs/php";
import OutputViewer from "./OutputViewer";

// Registering only the languages we need to keep the bundle lean
SyntaxHighlighter.registerLanguage("javascript", js);
SyntaxHighlighter.registerLanguage("xml", xml);
SyntaxHighlighter.registerLanguage("css", css);
SyntaxHighlighter.registerLanguage("php", php);

const langMap = { html: "xml", css: "css", js: "javascript", php: "php", react: "javascript" };
const runableTopics = ["html", "css", "js"];

/**
 * Practical Entry Card
 * DESIGN: Each practical is styled like a physical notebook page entry.
 */
export default function QuestionCard({ question, index, accent, topic, isOpen, onToggle }) {
  const [activeTab, setActiveTab] = useState("problem");

  // Format the index to look like '#01' for that manual numbering style
  const pIndex = (index + 1).toString().padStart(2, '0');

  // We only show the output tab if the topic is runable in the browser (HTML/CSS/JS)
  const showOutputTab = runableTopics.includes(topic);

  const tabs = [
    { id: "problem", label: "Practical Description" },
    { id: "code", label: "Source Code" },
  ];

  if (showOutputTab) {
    tabs.push({ id: "output", label: "Live Output" });
  }

  return (
    <article 
      className="practical-entry" 
      style={{ "--accent-color": accent }}
    >
      {/* Header / Trigger */}
      <button 
        className="entry-trigger" 
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <div className="p-index">#{pIndex}</div>
        <div className="p-title">{question.title}</div>
        <div className={`q-icon ${isOpen ? 'open' : ''}`} style={{ marginLeft: 'auto', opacity: 0.5 }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
      </button>

      {/* Expanded Content View */}
      {isOpen && (
        <div className="entry-body">
          {/* Internal Navigation for the Practical */}
          <div className="task-navigation">
            {tabs.map((tab) => (
              <button 
                key={tab.id}
                className={`task-nav-btn ${activeTab === tab.id ? "active" : ""}`} 
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="entry-viewport">
            {activeTab === "problem" && (
              <div className="problem-statement">
                {question.problem}
              </div>
            )}

            {activeTab === "code" && (
              <div className="snippet-box">
                <div className="snippet-header">
                  <span>{question.filename || `solution.${topic === "react" ? "jsx" : topic}`}</span>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <div className="mac-btn" style={{ background: '#ff5f56', opacity: 0.8 }} />
                    <div className="mac-btn" style={{ background: '#ffbd2e', opacity: 0.8 }} />
                    <div className="mac-btn" style={{ background: '#27c93f', opacity: 0.8 }} />
                  </div>
                </div>
                <SyntaxHighlighter
                  language={langMap[topic]}
                  style={atomOneDark}
                  showLineNumbers
                  customStyle={{ 
                    margin: 0, 
                    padding: '24px', 
                    fontSize: '13px', 
                    background: 'transparent',
                    lineHeight: '1.6'
                  }}
                >
                  {question.code || question.solution}
                </SyntaxHighlighter>
              </div>
            )}

            {activeTab === "output" && showOutputTab && (
              <OutputViewer 
                code={question.code || question.solution} 
                topic={topic} 
                accent={accent} 
              />
            )}
          </div>
        </div>
      )}
    </article>
  );
}