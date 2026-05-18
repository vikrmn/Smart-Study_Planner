import React from 'react';
import './SubjectList.css';

const SubjectList = ({ subjects, onDeleteSubject }) => {
  if (!subjects || subjects.length === 0) {
    return (
      <div className="glass-panel subject-list-empty animate-slide-up" style={{animationDelay: '0.1s'}}>
        <p>No subjects added yet.</p>
        <p style={{fontSize: '0.875rem', marginTop: '0.5rem'}}>Add your first subject to start planning!</p>
      </div>
    );
  }

  const getDifficultyClass = (diff) => {
    if (diff <= 2) return 'easy';
    if (diff === 3) return 'medium';
    return 'hard';
  };

  return (
    <div style={{marginTop: '2rem'}}>
      <h2 className="gradient-text" style={{fontSize: '1.5rem', marginBottom: '1.5rem'}}>Your Subjects</h2>
      <div className="subject-grid">
        {subjects.map((subject, index) => (
          <div 
            key={subject.id} 
            className="glass-panel subject-card animate-slide-up"
            style={{animationDelay: `${index * 0.1}s`}}
          >
            <div className="subject-header">
              <h3 className="subject-title">{subject.name}</h3>
              <button 
                onClick={() => onDeleteSubject(subject.id)}
                className="btn-remove"
                title="Remove Subject"
              >
                ✕
              </button>
            </div>
            
            <div className="subject-badges">
              <span className="badge">
                📅 {subject.daysUntilExam} days left
              </span>
              <span className={`badge ${getDifficultyClass(subject.difficulty)}`}>
                ⚡ Level {subject.difficulty}
              </span>
            </div>
            
            <div className="subject-progress-container">
              <div className="subject-progress-labels">
                <span>Workload Remaining</span>
                <span>{subject.remainingHours} hrs</span>
              </div>
              <div className="progress-bar-bg">
                <div 
                  className="progress-bar-fill" 
                  style={{ width: '100%' }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SubjectList;
