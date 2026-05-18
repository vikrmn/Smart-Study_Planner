import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import SubjectForm from './components/SubjectForm';
import SubjectList from './components/SubjectList';
import Timetable from './components/Timetable';
import { generateTimetable } from './utils/scheduler';
import './App.css';

function App() {
  const [subjects, setSubjects] = useState([]);
  const [dailyHours, setDailyHours] = useState(4);
  const [timetable, setTimetable] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_BASE = 'http://localhost:5000/api';

  // Fetch initial data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${API_BASE}/data`);
        const data = await response.json();
        setSubjects(data.subjects || []);
        setDailyHours(data.dailyHours || 4);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Recalculate timetable whenever subjects or daily hours change
  useEffect(() => {
    if (loading) return;
    const dailyMinutes = dailyHours * 60;
    const newTimetable = generateTimetable(dailyMinutes, subjects);
    setTimetable(newTimetable);
  }, [subjects, dailyHours, loading]);

  // Update backend when dailyHours changes (debounce slightly or just effect)
  useEffect(() => {
    if (loading) return;
    const updateSettings = async () => {
      try {
        await fetch(`${API_BASE}/settings`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ dailyHours })
        });
      } catch (error) {
        console.error("Failed to update settings:", error);
      }
    };
    updateSettings();
  }, [dailyHours, loading]);

  // Handlers
  const handleAddSubject = async (newSubject) => {
    try {
      await fetch(`${API_BASE}/subjects`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSubject)
      });
      setSubjects([...subjects, newSubject]);
    } catch (error) {
      console.error("Failed to add subject:", error);
    }
  };

  const handleDeleteSubject = async (id) => {
    try {
      await fetch(`${API_BASE}/subjects/${id}`, { method: 'DELETE' });
      setSubjects(subjects.filter(sub => sub.id !== id));
    } catch (error) {
      console.error("Failed to delete subject:", error);
    }
  };

  const handleMarkComplete = async (subjectId, minutesSpent) => {
    const hoursSpent = minutesSpent / 60;
    const subject = subjects.find(s => s.id === subjectId);
    if (!subject) return;

    const newRemaining = Math.max(0, parseFloat((subject.remainingHours - hoursSpent).toFixed(2)));

    try {
      await fetch(`${API_BASE}/subjects/${subjectId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ remainingHours: newRemaining })
      });

      // Update local state
      setSubjects(subjects.map(sub => 
        sub.id === subjectId ? { ...sub, remainingHours: newRemaining } : sub
      ));

      // Mark visually in timetable
      setTimetable(timetable.map(session => 
        session.subjectId === subjectId ? { ...session, completed: true } : session
      ));
    } catch (error) {
      console.error("Failed to update subject progress:", error);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
          <div className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: '600' }}>Loading your plan...</div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="app-grid">
        <div className="app-left-col">
          <SubjectForm onAddSubject={handleAddSubject} />
          <SubjectList subjects={subjects} onDeleteSubject={handleDeleteSubject} />
        </div>
        <div className="app-right-col">
          <Timetable 
            timetable={timetable} 
            dailyHours={dailyHours}
            setDailyHours={setDailyHours}
            onMarkComplete={handleMarkComplete}
          />
        </div>
      </div>
    </Layout>
  );
}

export default App;
