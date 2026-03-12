import { useState } from "react";
import { WEEK_DAYS } from "../../data/weekSchedule.js";
import "./NewStudentModal.css";

const INITIAL_FORM = {
  name: "",
  monthlyAmount: "",
  classDurationMinutes: "60",
  schedule: [{ day: WEEK_DAYS[0], time: "08:00" }]
};

function NewStudentModal({ isOpen, onClose, onCreateStudent }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const updateScheduleItem = (index, key, value) => {
    setErrorMessage("");
    setFormData((prev) => ({
      ...prev,
      schedule: prev.schedule.map((item, i) =>
        i === index ? { ...item, [key]: value } : item
      )
    }));
  };

  const addScheduleItem = () => {
    setErrorMessage("");
    setFormData((prev) => ({
      ...prev,
      schedule: [...prev.schedule, { day: WEEK_DAYS[0], time: "08:00" }]
    }));
  };

  const removeScheduleItem = (index) => {
    setErrorMessage("");
    setFormData((prev) => ({
      ...prev,
      schedule: prev.schedule.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");

    const normalizedName = formData.name.trim();
    if (!normalizedName) return;

    const normalizedSchedule = formData.schedule.filter(
      (item) => item.day && item.time
    );
    if (normalizedSchedule.length === 0) {
      setErrorMessage("Adicione ao menos um dia e horario de aula.");
      return;
    }

    const seen = new Set();
    const hasDuplicateSchedule = normalizedSchedule.some((item) => {
      const key = `${item.day}-${item.time}`;
      if (seen.has(key)) return true;
      seen.add(key);
      return false;
    });

    if (hasDuplicateSchedule) {
      setErrorMessage("Existem horarios repetidos. Ajuste os dias/horarios.");
      return;
    }

    try {
      setIsSubmitting(true);
      await onCreateStudent({
        id: crypto.randomUUID(),
        name: normalizedName,
        monthlyAmount: Number(formData.monthlyAmount) || 0,
        classDurationMinutes: Number(formData.classDurationMinutes) || 60,
        studyFocus: "Sem conteudo definido.",
        schedule: normalizedSchedule
      });

      setFormData(INITIAL_FORM);
      onClose();
    } catch (error) {
      setErrorMessage(String(error.message || error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="modal-overlay" role="dialog" aria-modal="true">
      <article className="modal-card">
        <h2>Novo Aluno</h2>

        <form className="new-student-form" onSubmit={handleSubmit}>
          <label>
            Nome do aluno
            <input
              type="text"
              value={formData.name}
              onChange={(event) =>
                setFormData((prev) => ({ ...prev, name: event.target.value }))
              }
              onInput={() => setErrorMessage("")}
              required
            />
          </label>

          <label>
            Valor pago por mês
            <input
              type="number"
              min="0"
              value={formData.monthlyAmount}
              onChange={(event) =>
                setFormData((prev) => ({
                  ...prev,
                  monthlyAmount: event.target.value
                }))
              }
              onInput={() => setErrorMessage("")}
              required
            />
          </label>

          <label>
            Duração da aula (min)
            <input
              type="number"
              min="1"
              value={formData.classDurationMinutes}
              onChange={(event) =>
                setFormData((prev) => ({
                  ...prev,
                  classDurationMinutes: event.target.value
                }))
              }
              onInput={() => setErrorMessage("")}
              required
            />
          </label>

          <div className="schedule-input-head">
            <strong>Dias e horários das aulas</strong>
            <button type="button" className="secondary-btn" onClick={addScheduleItem}>
              + Horário
            </button>
          </div>

          <div className="schedule-input-list">
            {formData.schedule.map((item, index) => (
              <div key={`${item.day}-${item.time}-${index}`} className="schedule-input-row">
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

          {errorMessage && <p className="form-error">{errorMessage}</p>}

          <div className="modal-actions">
            <button
              type="button"
              className="secondary-btn"
              disabled={isSubmitting}
              onClick={() => {
                setFormData(INITIAL_FORM);
                setErrorMessage("");
                onClose();
              }}
            >
              Cancelar
            </button>
            <button type="submit" className="primary-btn" disabled={isSubmitting}>
              {isSubmitting ? "Salvando..." : "Salvar aluno"}
            </button>
          </div>
        </form>
      </article>
    </section>
  );
}

export default NewStudentModal;
