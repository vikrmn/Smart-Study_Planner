/**
 * Calculates the study timetable based on available time and subject priorities.
 * 
 * @param {number} dailyAvailableMinutes - Total minutes available for study today.
 * @param {Array} subjects - Array of subject objects { id, name, daysUntilExam, difficulty, remainingHours }
 * @returns {Array} - Array of study blocks { subjectId, subjectName, allocatedMinutes }
 */
export const generateTimetable = (dailyAvailableMinutes, subjects) => {
  if (!subjects || subjects.length === 0 || dailyAvailableMinutes <= 0) {
    return [];
  }

  // Filter out subjects that are already completed (remainingHours <= 0)
  const activeSubjects = subjects.filter(sub => sub.remainingHours > 0);

  if (activeSubjects.length === 0) {
    return [];
  }

  // 1. Calculate Priority Weight for each subject
  // Weight = (10 / max(1, days_until_exam)) * difficulty
  let totalWeight = 0;
  const subjectsWithWeight = activeSubjects.map(sub => {
    const urgency = 10 / Math.max(1, sub.daysUntilExam);
    const weight = urgency * sub.difficulty;
    totalWeight += weight;
    return { ...sub, weight };
  });

  // 2. Allocate time proportionally
  let timetable = subjectsWithWeight.map(sub => {
    // Proportional minutes based on weight
    let allocatedMinutes = Math.round((sub.weight / totalWeight) * dailyAvailableMinutes);
    
    // Convert remainingHours to minutes for capping
    const maxNeededMinutes = sub.remainingHours * 60;
    
    // Cap allocation to max needed
    if (allocatedMinutes > maxNeededMinutes) {
      allocatedMinutes = maxNeededMinutes;
    }

    return {
      subjectId: sub.id,
      subjectName: sub.name,
      allocatedMinutes,
      completed: false
    };
  });

  // 3. Clean up edge cases (e.g., extremely small blocks)
  // Let's enforce a minimum block of 15 minutes if they have time.
  const MIN_BLOCK = 15;
  timetable = timetable.filter(block => block.allocatedMinutes >= MIN_BLOCK);

  // Re-adjust if we filtered out everything but still have time (edge case)
  if (timetable.length === 0 && activeSubjects.length > 0) {
    // Just give the most important subject all the time, up to its max needed
    const topSubject = [...subjectsWithWeight].sort((a, b) => b.weight - a.weight)[0];
    const maxNeeded = topSubject.remainingHours * 60;
    timetable.push({
      subjectId: topSubject.id,
      subjectName: topSubject.name,
      allocatedMinutes: Math.min(dailyAvailableMinutes, maxNeeded),
      completed: false
    });
  }

  // Sort timetable by allocated time (longest study session first)
  return timetable.sort((a, b) => b.allocatedMinutes - a.allocatedMinutes);
};

/**
 * Helper to format minutes into a readable string (e.g., "2 hrs 15 mins" or "45 mins")
 */
export const formatMinutes = (totalMinutes) => {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  
  if (hours > 0 && minutes > 0) {
    return `${hours} hr${hours > 1 ? 's' : ''} ${minutes} min${minutes > 1 ? 's' : ''}`;
  } else if (hours > 0) {
    return `${hours} hr${hours > 1 ? 's' : ''}`;
  } else {
    return `${minutes} min${minutes > 1 ? 's' : ''}`;
  }
};
