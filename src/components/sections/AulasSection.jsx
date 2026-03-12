import { WEEK_DAYS } from "../../data/weekSchedule.js";
import "./AulasSection.css";

function AulasSection({ students }) {
  const lessonsByDay = WEEK_DAYS.reduce((acc, day) => {
    acc[day] = [];
    return acc;
  }, {});

  students.forEach((student) => {
    student.schedule.forEach((lesson) => {
      if (lessonsByDay[lesson.day]) {
        lessonsByDay[lesson.day].push({
          time: lesson.time,
          studentName: student.name
        });
      }
    });
  });

  WEEK_DAYS.forEach((day) => {
    lessonsByDay[day].sort((a, b) => a.time.localeCompare(b.time));
  });

  return (
    <section className="aulas-section" aria-labelledby="aulas-title">
      <h2 id="aulas-title" className="aulas-title">
        Agenda de Aulas
      </h2>

      <div className="aulas-grid">
        {WEEK_DAYS.map((day) => {
          const lessons = lessonsByDay[day];

          return (
            <article key={day} className="day-column">
              <h3 className="day-title">{day}</h3>

              {lessons.length > 0 ? (
                <ul className="time-list">
                  {lessons.map((lesson) => (
                    <li key={`${day}-${lesson.time}-${lesson.studentName}`} className="time-item">
                      <span className="lesson-time">{lesson.time}</span>
                      <span className="lesson-student">{lesson.studentName}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="empty-day">Sem aula</p>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default AulasSection;
