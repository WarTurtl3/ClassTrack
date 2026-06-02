import { useEffect, useMemo, useState } from "react";
import { WEEK_DAYS } from "../../data/weekSchedule.js";
import "./AlunosSection.css";

function AlunosSection({ students, onUpdateStudent, onRemoveStudent }) {
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id ?? null);
  const [isEditingFocus, setIsEditingFocus] = useState(false);
  const [focusDraft, setFocusDraft] = useState("");
  const [isEditingDetails, setIsEditingDetails] = useState(false);
  const [detailsDraft, setDetailsDraft] = useState(null);
  const [actionError, setActionError] = useState("");

  const selectedStudent = useMemo(
    () => students.find((student) => student.id === selectedStudentId) ?? null,
    [students, selectedStudentId]
  );

  useEffect(() => {
    if (students.length === 0) {
      setSelectedStudentId(null);
      return;
    }

    const selectedStillExists = students.some(
      (student) => student.id === selectedStudentId
    );

    if (!selectedStillExists) {
      setSelectedStudentId(students[0].id);
    }
  }, [students, selectedStudentId]);

  const openFocusEditor = () => {
    if (!selectedStudent) return;
    setActionError("");
    setFocusDraft(selectedStudent.studyFocus);
    setIsEditingFocus(true);
  };

  const saveFocus = async () => {
    if (!selectedStudent) return;

    try {
      setActionError("");
      await onUpdateStudent(selectedStudent.id, {
        studyFocus: focusDraft.trim() || "Sem conteúdo definido."
      });
      setIsEditingFocus(false);
    } catch (error) {
      setActionError(String(error.message || error));
    }
  };

  const openDetailsEditor = () => {
    if (!selectedStudent) return;
    setActionError("");
    setDetailsDraft({
      classDurationMinutes: selectedStudent.classDurationMinutes,
      monthlyAmount: selectedStudent.monthlyAmount,
      schedule: selectedStudent.schedule.map((item) => ({ ...item }))
    });
    setIsEditingDetails(true);
  };

  const updateScheduleItem = (index, key, value) => {
    setDetailsDraft((prev) => ({
      ...prev,
      schedule: prev.schedule.map((item, i) =>
        i === index ? { ...item, [key]: value } : item
      )
    }));
  };

  const addScheduleItem = () => {
    setDetailsDraft((prev) => ({
      ...prev,
      schedule: [...prev.schedule, { day: "Segunda", time: "08:00" }]
    }));
  };

  const removeScheduleItem = (index) => {
    setDetailsDraft((prev) => ({
      ...prev,
      schedule: prev.schedule.filter((_, i) => i !== index)
    }));
  };

  const saveDetails = async () => {
    if (!selectedStudent || !detailsDraft) return;

    const normalizedSchedule = detailsDraft.schedule
      .filter((item) => item.day && item.time)
      .sort((a, b) => {
        if (a.day === b.day) return a.time.localeCompare(b.time);
        return WEEK_DAYS.indexOf(a.day) - WEEK_DAYS.indexOf(b.day);
      });

    try {
      setActionError("");
      await onUpdateStudent(selectedStudent.id, {
        classDurationMinutes: Number(detailsDraft.classDurationMinutes) || 0,
        monthlyAmount: Number(detailsDraft.monthlyAmount) || 0,
        schedule: normalizedSchedule
      });

      setIsEditingDetails(false);
      setDetailsDraft(null);
    } catch (error) {
      setActionError(String(error.message || error));
    }
  };

  const handleRemoveStudent = async () => {
    if (!selectedStudent) return;

    const shouldRemove = window.confirm(
      `Remover ${selectedStudent.name} do sistema?`
    );

    if (!shouldRemove) return;

    setIsEditingFocus(false);
    setIsEditingDetails(false);
    setDetailsDraft(null);
    try {
      setActionError("");
      await onRemoveStudent(selectedStudent.id);
    } catch (error) {
      setActionError(String(error.message || error));
    }
  };

  return (
    <section className="alunos-section" aria-labelledby="alunos-title">
      <h2 id="alunos-title" className="alunos-title">
        Alunos
      </h2>

      <div className="alunos-layout">
        <aside className="alunos-list">
          {students.map((student) => (
            <button
              key={student.id}
              type="button"
              className={`aluno-item ${selectedStudentId === student.id ? "is-active" : ""}`}
              onClick={() => {
                setSelectedStudentId(student.id);
                setIsEditingFocus(false);
                setIsEditingDetails(false);
              }}
            >
              {student.name}
            </button>
          ))}
        </aside>

        <article className="aluno-details">
          {selectedStudent ? (
            <>
              <h3 className="aluno-name">{selectedStudent.name}</h3>
              <p>
                <strong>Quantidade de aulas por semana:</strong>{" "}
                {selectedStudent.schedule.length}
              </p>
              <p>
                <strong>Duração das aulas:</strong>{" "}
                {selectedStudent.classDurationMinutes} minutos
              </p>
              <p>
                <strong>Valor pago por mês:</strong> R$ {selectedStudent.monthlyAmount}
              </p>

              {actionError && <p className="action-error">{actionError}</p>}

              <div className="schedule-area">
                <h4>Horários da semana</h4>
                <ul className="schedule-list">
                  {selectedStudent.schedule.map((item, index) => (
                    <li key={`${item.day}-${item.time}-${index}`}>
                      {item.day} - {item.time}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="details-actions">
                <button type="button" className="secondary-btn" onClick={openDetailsEditor}>
                  Alterar dados do aluno
                </button>
                <button type="button" className="danger-btn" onClick={handleRemoveStudent}>
                  Remover aluno
                </button>
              </div>

              {isEditingDetails && detailsDraft && (
                <div className="edit-panel">
                  <h4>Editar dados (nome bloqueado)</h4>

                  <label>
                    Duração das aulas (min)
                    <input
                      type="number"
                      min="0"
                      value={detailsDraft.classDurationMinutes}
                      onChange={(event) =>
                        setDetailsDraft((prev) => ({
                          ...prev,
                          classDurationMinutes: event.target.value
                        }))
                      }
                    />
                  </label>

                  <label>
                    Valor pago por mês
                    <input
                      type="number"
                      min="0"
                      value={detailsDraft.monthlyAmount}
                      onChange={(event) =>
                        setDetailsDraft((prev) => ({
                          ...prev,
                          monthlyAmount: event.target.value
                        }))
                      }
                    />
                  </label>

                  <div className="schedule-editor">
                    <div className="schedule-editor-head">
                      <strong>Dias e horários</strong>
                      <button type="button" className="secondary-btn" onClick={addScheduleItem}>
                        + Horário
                      </button>
                    </div>

                    {detailsDraft.schedule.map((item, index) => (
                      <div key={`edit-${index}`} className="schedule-row">
                        <select
                          value={item.day}
                          onChange={(event) =>
                            updateScheduleItem(index, "day", event.target.value)
                          }
                        >
                          {WEEK_DAYS.map((day) => (
                            <option key={day} value={day}>
                              {day}
                            </option>
                          ))}
                        </select>

                        <input
                          type="time"
                          value={item.time}
                          onChange={(event) =>
                            updateScheduleItem(index, "time", event.target.value)
                          }
                        />

                        <button
                          type="button"
                          className="danger-btn"
                          onClick={() => removeScheduleItem(index)}
                        >
                          Remover
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="focus-actions">
                    <button
                      type="button"
                      className="secondary-btn"
                      onClick={() => {
                        setIsEditingDetails(false);
                        setDetailsDraft(null);
                      }}
                    >
                      Cancelar
                    </button>
                    <button type="button" className="primary-btn" onClick={saveDetails}>
                      Salvar dados
                    </button>
                  </div>
                </div>
              )}

              <div className="focus-area">
                <h4>Conteúdo trabalhado</h4>

                {isEditingFocus ? (
                  <>
                    <textarea
                      rows="4"
                      value={focusDraft}
                      onChange={(event) => setFocusDraft(event.target.value)}
                    />
                    <div className="focus-actions">
                      <button
                        type="button"
                        className="secondary-btn"
                        onClick={() => setIsEditingFocus(false)}
                      >
                        Cancelar
                      </button>
                      <button type="button" className="primary-btn" onClick={saveFocus}>
                        Salvar conteúdo
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <p>{selectedStudent.studyFocus}</p>
                    <button type="button" className="primary-btn" onClick={openFocusEditor}>
                      Incluir / Alterar conteúdo
                    </button>
                  </>
                )}
              </div>
            </>
          ) : (
            <p>Selecione um aluno para visualizar os dados.</p>
          )}
        </article>
      </div>
    </section>
  );
}

export default AlunosSection;
