import React from 'react';
import './Layout.css';

const Layout = ({ children }) => {
  return (
    <div className="layout-container">
      <header className="app-header animate-slide-up">
        <div className="header-content">
          <div className="logo-container">
            <span className="logo-icon">🧠</span>
            <h1 className="logo-text">
              Smart <span className="gradient-text">Study Planner</span>
            </h1>
          </div>
          <p className="header-subtitle">Auto Timetable Generator</p>
        </div>
      </header>
      <main className="main-content">
        {children}
      </main>
      <footer className="app-footer">
        <p>Built for efficient studying without the stress.</p>
      </footer>
    </div>
  );
};

export default Layout;
