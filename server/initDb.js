import db from "./db.js";
import { seedStudents } from "./seedData.js";

db.exec(`
  CREATE TABLE IF NOT EXISTS students (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    class_duration_minutes INTEGER NOT NULL DEFAULT 60,
    monthly_amount REAL NOT NULL DEFAULT 0,
    study_focus TEXT NOT NULL DEFAULT 'Sem conteudo definido.',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS schedules (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id TEXT NOT NULL,
    day TEXT NOT NULL,
    time TEXT NOT NULL,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
  );
`);

const studentCount = db.prepare("SELECT COUNT(*) AS total FROM students").get();
if (studentCount.total === 0) {
  const insertStudent = db.prepare(`
    INSERT INTO students (id, name, class_duration_minutes, monthly_amount, study_focus)
    VALUES (@id, @name, @classDurationMinutes, @monthlyAmount, @studyFocus)
  `);

  const insertSchedule = db.prepare(`
    INSERT INTO schedules (student_id, day, time)
    VALUES (@studentId, @day, @time)
  `);

  try {
    db.exec("BEGIN;");
    seedStudents.forEach((student) => {
      insertStudent.run({
        id: student.id,
        name: student.name,
        classDurationMinutes: student.classDurationMinutes,
        monthlyAmount: student.monthlyAmount,
        studyFocus: student.studyFocus
      });
      student.schedule.forEach((slot) => {
        insertSchedule.run({
          studentId: student.id,
          day: slot.day,
          time: slot.time
        });
      });
    });
    db.exec("COMMIT;");
    console.log("Banco inicializado e dados de exemplo inseridos.");
  } catch (error) {
    db.exec("ROLLBACK;");
    throw error;
  }
} else {
  console.log("Banco inicializado. Dados existentes preservados.");
}
