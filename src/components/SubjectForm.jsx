import React, { useState } from 'react';
import './SubjectForm.css';

const SubjectForm = ({ onAddSubject }) => {
  const [name, setName] = useState('');
  const [daysUntilExam, setDaysUntilExam] = useState('');
  const [difficulty, setDifficulty] = useState(3);
  const [remainingHours, setRemainingHours] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !daysUntilExam || !remainingHours) return;

    onAddSubject({
      id: Date.now().toString(),
      name,
      daysUntilExam: parseInt(daysUntilExam),
      difficulty: parseInt(difficulty),
      remainingHours: parseFloat(remainingHours),
    });

    setName('');
    setDaysUntilExam('');
    setDifficulty(3);
    setRemainingHours('');
  };

  return (
    <div className="glass-panel form-container animate-slide-up">
      <h2 className="gradient-text form-title">Add New Subject</h2>
      <form onSubmit={handleSubmit} className="form-layout">
        
        <div>
          <label className="input-label" htmlFor="name">Subject Name</label>
          <input 
            id="name"
            type="text" 
            className="input-field" 
            placeholder="e.g., Java Programming" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-col">
            <label className="input-label" htmlFor="days">Days Until Exam</label>
            <input 
              id="days"
              type="number" 
              min="1"
              className="input-field" 
              placeholder="e.g., 5" 
              value={daysUntilExam}
              onChange={(e) => setDaysUntilExam(e.target.value)}
              required
            />
          </div>
          
          <div className="form-col">
            <label className="input-label" htmlFor="hours">Total Hours Needed</label>
            <input 
              id="hours"
              type="number" 
              min="0.5"
              step="0.5"
              className="input-field" 
              placeholder="e.g., 20" 
              value={remainingHours}
              onChange={(e) => setRemainingHours(e.target.value)}
              required
            />
          </div>
        </div>

        <div>
          <label className="input-label" htmlFor="difficulty">
            Difficulty (1 - Easy, 5 - Hard): {difficulty}
          </label>
          <input 
            id="difficulty"
            type="range" 
            min="1" 
            max="5" 
            className="range-input" 
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
          />
        </div>

        <button type="submit" className="btn-primary submit-btn">
          + Add Subject
        </button>
      </form>
    </div>
  );
};

export default SubjectForm;
