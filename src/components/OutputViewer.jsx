import { useRef, useEffect, useState } from "react";

/**
 * OutputViewer Component
 * Handles live rendering of HTML/CSS/JS code snippets in an iframe.
 * 
 * Note: We're using a Blob-based approach to securely render the dynamic code.
 */
export default function OutputViewer({ code, topic, accent }) {
  const iframeRef = useRef(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setIsReady(false);
    const iframe = iframeRef.current;
    if (!iframe) return;

    let content = "";

    // For Lab Manual, we usually just render the code as is if it's HTML/CSS/JS
    if (["html", "css", "js"].includes(topic)) {
      content = `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: -apple-system, sans-serif; padding: 20px; line-height: 1.5; color: #334155; }
              ${topic === 'css' ? code : ''}
            </style>
          </head>
          <body>
            ${topic === 'html' ? code : ''}
            <script>${topic === 'js' ? code : ''}</script>
          </body>
        </html>
      `;
    }

    const blob = new Blob([content], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    iframe.src = url;
    iframe.onload = () => setIsReady(true);

    return () => URL.revokeObjectURL(url);
  }, [code, topic]);

  return (
    <div className="output-viewport-container">
      {/* Small header for the output window */}
      <div style={{
        background: "#f8f9fa",
        borderRadius: "8px 8px 0 0",
        padding: "10px 18px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        border: "1px solid var(--border-line)",
        borderBottom: "none"
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: 8, height: 8, borderRadius: "50%",
            background: isReady ? "#27c93f" : "#cbd5e1",
            transition: "background 0.3s"
          }}/>
          <span className="text-mono" style={{ fontSize: '10px', color: '#64748b' }}>LIVE_OUTPUT_VIEW</span>
        </div>
        <span style={{ fontSize: '10px', color: '#94a3b8' }}>PCS-693 Manual</span>
      </div>

      <iframe
        ref={iframeRef}
        title="Practical Output"
        style={{
          width: "100%",
          height: 380,
          border: "1px solid var(--border-line)",
          borderRadius: "0 0 8px 8px",
          background: "#fff",
          boxShadow: "inset 0 2px 4px rgba(0,0,0,0.02)"
        }}
        sandbox="allow-scripts"
      />
    </div>
  );
}