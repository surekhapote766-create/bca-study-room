window.STUDY = { subjects: [], lessons: [] };
window.registerCourse = function (subject, lessons) {
  STUDY.subjects.push(subject);
  for (const [week, title, summary, sections, questions] of lessons) {
    STUDY.lessons.push({subject: subject.id, week, title, summary, sections, questions});
  }
};
