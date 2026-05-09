/**
 * Navigation Component
 * 
 * DESIGN NOTE: 
 * We're keeping the filename 'Sidebar.jsx' to avoid refactoring the import paths in App.js,
 * but the layout has been completely overhauled into a sticky top-nav. 
 * This gives the Lab Manual a much more modern and spacious feel compared to a traditional sidebar.
 */

const ManualIcons = {
  html: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 18l6-6-6-6M8 6l-6 6 6 6" /></svg>,
  css: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" /></svg>,
  js: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>,
  php: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" /><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" /></svg>,
  react: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(45 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-45 12 12)" /></svg>,
};

/**
 * Brand Logo Component
 * A 'Full Stack' themed icon showing three layers: Frontend, Backend, and Database.
 */
const LabLogo = () => (
  <svg className="brand-logo" width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Bottom Layer: Database/Storage */}
    <path d="M6 22L16 26L26 22L16 18L6 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.3"/>
    
    {/* Middle Layer: Backend/Logic */}
    <path d="M6 16L16 20L26 16L16 12L6 16Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.6"/>
    
    {/* Top Layer: Frontend/UI */}
    <path d="M6 10L16 14L26 10L16 6L6 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    
    {/* Code Symbol on Top */}
    <path d="M13 10L12 11M19 10L20 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);


export default function Sidebar({ activeTopic, setActiveTopic, topicMap }) {
  return (
    <nav className="top-nav">
      {/* Brand Identity Area */}
      <div className="brand-meta">
        <LabLogo />
        <div>
          <h2>Lab Manual</h2>
          <span>Full Stack Web Development</span>
        </div>
      </div>


      {/* Dynamic Subject Switcher */}
      <div className="subject-tabs">
        {Object.entries(topicMap).map(([key, data]) => {
          const Icon = ManualIcons[key];
          const isActive = activeTopic === key;

          return (
            <button
              key={key}
              onClick={() => setActiveTopic(key)}
              className={`tab-link ${isActive ? "is-active" : ""}`}
              style={isActive ? { "--active-accent": data.accent } : {}}
            >
              <span style={{ marginRight: '8px', display: 'inline-flex', verticalAlign: 'middle', opacity: 0.7 }}>
                <Icon />
              </span>
              {data.label.split(' ')[0]}
            </button>
          );
        })}
      </div>

      {/* Student Profile Block - Styled as a physical ID label */}
      <div className="id-badge">
        <span style={{ color: '#8b949e', fontSize: '10px' }}>STUDENT_RECORD:</span>
        <span className="text-mono">Aditya Singh [Roll No:08]</span>
        <span className="text-mono" style={{ fontSize: '10px', opacity: 0.6 }}>B.Tech CSE &bull; SEM-VI</span>
      </div>
    </nav>
  );
}