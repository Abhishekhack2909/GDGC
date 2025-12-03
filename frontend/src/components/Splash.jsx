import './Splash.css';

function Splash({ darkMode }) {
  return (
    <div className={`splash ${darkMode ? 'dark' : 'light'}`}>
      <div className="splash-content">
        <div className="logo-animation">
          <svg className="gdg-logo" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
            <g className="logo-group">
              <rect className="rect-blue" x="20" y="20" width="35" height="35" rx="4" fill="#4285F4"/>
              <rect className="rect-red" x="65" y="20" width="35" height="35" rx="4" fill="#EA4335"/>
              <rect className="rect-yellow" x="20" y="65" width="35" height="35" rx="4" fill="#FBBC04"/>
              <rect className="rect-green" x="65" y="65" width="35" height="35" rx="4" fill="#34A853"/>
              <circle className="center-circle" cx="60" cy="60" r="18" fill="none" stroke="#5f6368" strokeWidth="3"/>
            </g>
          </svg>
        </div>
        <h1 className="app-name">Google Developer Groups</h1>
        <h2 className="chapter-name">on Campus</h2>
        <p className="institution">Vellore Institute of Technology</p>
        <div className="loading-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  );
}

export default Splash;
