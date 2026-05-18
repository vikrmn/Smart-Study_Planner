import React from 'react';
import { formatMinutes } from '../utils/scheduler';
import './Timetable.css';

const Timetable = ({ 
  timetable, 
  dailyHours, 
  setDailyHours, 
  onMarkComplete 
}) => {
  return (
    <div className="glass-panel timetable-container animate-slide-up" style={{animationDelay: '0.2s'}}>
      <div className="timetable-header">
        <h2 className="gradient-text timetable-title">Today's Smart Plan</h2>
        <div className="daily-hours-input">
          <label htmlFor="dailyHours" className="input-label" style={{marginBottom: 0}}>Study Hours:</label>
          <input 
            id="dailyHours"
            type="number" 
            min="1" 
            max="24"
            className="hours-input" 
            value={dailyHours}
            onChange={(e) => setDailyHours(parseFloat(e.target.value) || 0)}
          />
        </div>
      </div>

      {!timetable || timetable.length === 0 ? (
        <div className="empty-state">
          <p>No subjects require studying today.</p>
          <p style={{fontSize: '0.875rem', marginTop: '0.5rem'}}>Add subjects or increase daily hours to generate a plan.</p>
        </div>
      ) : (
        <div className="timeline">
          {timetable.map((session, index) => (
            <div 
              key={`${session.subjectId}-${index}`} 
              className="timeline-item animate-slide-up"
              style={{animationDelay: `${0.3 + index * 0.1}s`}}
            >
              <div className={`timeline-dot ${session.completed ? 'completed' : ''}`}></div>
              <div className={`timeline-content ${session.completed ? 'completed' : ''}`}>
                <div>
                  <h3 className="session-name" style={{ textDecoration: session.completed ? 'line-through' : 'none' }}>
                    {session.subjectName}
                  </h3>
                  <div className="session-duration">
                    ⏱️ {formatMinutes(session.allocatedMinutes)}
                  </div>
                </div>
                {!session.completed && (
                  <button 
                    onClick={() => onMarkComplete(session.subjectId, session.allocatedMinutes)}
                    className="btn-done"
                  >
                    ✓ Mark Done
                  </button>
                )}
                {session.completed && (
                  <span style={{color: 'var(--success)', fontWeight: 'bold'}}>✓ Completed</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Timetable;
