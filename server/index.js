import express from "express";
import cors from "cors";
import db from "./db.js";
import "./initDb.js";

const app = express();
const PORT = process.env.PORT || 3333;

app.use(cors());
app.use(express.json());

function getStudents() {
  const students = db
    .prepare(
      `
      SELECT id, name, class_duration_minutes, monthly_amount, study_focus
      FROM students
      ORDER BY name
    `
    )
    .all();

  const schedules = db
    .prepare(
      `
      SELECT student_id, day, time
      FROM schedules
      ORDER BY day, time
    `
    )
    .all();

  return students.map((student) => ({
    id: student.id,
    name: student.name,
    classDurationMinutes: student.class_duration_minutes,
    monthlyAmount: student.monthly_amount,
    studyFocus: student.study_focus,
    schedule: schedules
      .filter((slot) => slot.student_id === student.id)
      .map((slot) => ({ day: slot.day, time: slot.time }))
  }));
}

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/api/students", (_req, res) => {
  res.json(getStudents());
});

app.post("/api/students", (req, res) => {
  const {
    id,
    name,
    classDurationMinutes = 60,
    monthlyAmount = 0,
    studyFocus = "Sem conteúdo definido.",
    schedule = []
  } = req.body;

  if (!id || !name) {
    return res.status(400).json({ message: "Campos obrigatórios: id e name." });
  }

  const insertStudent = db.prepare(`
    INSERT INTO students (id, name, class_duration_minutes, monthly_amount, study_focus)
    VALUES (?, ?, ?, ?, ?)
  `);

  const insertSchedule = db.prepare(`
    INSERT INTO schedules (student_id, day, time)
    VALUES (?, ?, ?)
  `);

  try {
    db.exec("BEGIN;");
    insertStudent.run(id, name, classDurationMinutes, monthlyAmount, studyFocus);
    schedule.forEach((slot) => {
      insertSchedule.run(id, slot.day, slot.time);
    });
    db.exec("COMMIT;");
    return res.status(201).json({ message: "Aluno criado com sucesso." });
  } catch (error) {
    db.exec("ROLLBACK;");
    return res.status(500).json({ message: "Erro ao criar aluno.", error: String(error) });
  }
});

app.put("/api/students/:id", (req, res) => {
  const { id } = req.params;
  const {
    name,
    classDurationMinutes,
    monthlyAmount,
    studyFocus,
    schedule
  } = req.body;

  const existing = db.prepare("SELECT id FROM students WHERE id = ?").get(id);
  if (!existing) {
    return res.status(404).json({ message: "Aluno não encontrado." });
  }

  const updateStudent = db.prepare(`
    UPDATE students
    SET
      name = COALESCE(?, name),
      class_duration_minutes = COALESCE(?, class_duration_minutes),
      monthly_amount = COALESCE(?, monthly_amount),
      study_focus = COALESCE(?, study_focus)
    WHERE id = ?
  `);

  const deleteSchedule = db.prepare("DELETE FROM schedules WHERE student_id = ?");
  const insertSchedule = db.prepare(`
    INSERT INTO schedules (student_id, day, time)
    VALUES (?, ?, ?)
  `);

  try {
    db.exec("BEGIN;");
    updateStudent.run(
      name ?? null,
      classDurationMinutes ?? null,
      monthlyAmount ?? null,
      studyFocus ?? null,
      id
    );

    if (Array.isArray(schedule)) {
      deleteSchedule.run(id);
      schedule.forEach((slot) => {
        insertSchedule.run(id, slot.day, slot.time);
      });
    }
    db.exec("COMMIT;");
    return res.json({ message: "Aluno atualizado com sucesso." });
  } catch (error) {
    db.exec("ROLLBACK;");
    return res.status(500).json({ message: "Erro ao atualizar aluno.", error: String(error) });
  }
});

app.delete("/api/students/:id", (req, res) => {
  const { id } = req.params;

  const result = db.prepare("DELETE FROM students WHERE id = ?").run(id);
  if (result.changes === 0) {
    return res.status(404).json({ message: "Aluno não encontrado." });
  }

  return res.json({ message: "Aluno removido com sucesso." });
});

app.listen(PORT, () => {
  console.log(`API ClassTrack ativa em http://localhost:${PORT}`);
});

