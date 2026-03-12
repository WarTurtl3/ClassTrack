import { useState } from "react";
import "./FinanceiroSection.css";

const MONTHS = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun"];
const MONTH_FACTORS = [0.94, 0.98, 1, 1.03, 1.01, 1.05];

function formatCurrency(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function FinanceiroSection({ students }) {
  const [isHourlyPanelOpen, setIsHourlyPanelOpen] = useState(false);

  const monthlyTotal = students.reduce(
    (sum, student) => sum + Number(student.monthlyAmount || 0),
    0
  );

  const monthlySeries = MONTHS.map((month, index) => ({
    month,
    amount: Math.round(monthlyTotal * MONTH_FACTORS[index])
  }));

  const maxAmount = Math.max(...monthlySeries.map((item) => item.amount), 1);

  const hourlyByStudent = students.map((student) => {
    const weeklyClasses = student.schedule.length;
    const weeklyHours =
      (weeklyClasses * Number(student.classDurationMinutes || 0)) / 60;
    const monthlyHours = weeklyHours * 4.33;
    const hourlyRate =
      monthlyHours > 0 ? Number(student.monthlyAmount || 0) / monthlyHours : 0;

    return {
      id: student.id,
      name: student.name,
      weeklyClasses,
      classDurationMinutes: Number(student.classDurationMinutes || 0),
      monthlyHours,
      hourlyRate
    };
  });

  return (
    <section className="financeiro-section" aria-labelledby="financeiro-title">
      <h2 id="financeiro-title" className="financeiro-title">
        Financeiro
      </h2>

      <div className="financeiro-top-grid">
        <aside className="financeiro-left-card">
          <h3>Alunos e mensalidades</h3>

          <ul className="financeiro-student-list">
            {students.map((student) => (
              <li key={student.id}>
                <span>{student.name}</span>
                <strong>{formatCurrency(Number(student.monthlyAmount || 0))}</strong>
              </li>
            ))}
          </ul>

          <div className="financeiro-total">
            <span>Total mensal</span>
            <strong>{formatCurrency(monthlyTotal)}</strong>
          </div>
        </aside>

        <article className="financeiro-right-card">
          <h3>Remuneração por mês</h3>

          <div className="chart-area" aria-label="Gráfico de remuneração por mês">
            {monthlySeries.map((item) => (
              <div key={item.month} className="chart-col">
                <span className="chart-value">{formatCurrency(item.amount)}</span>
                <div
                  className="chart-bar"
                  style={{ height: `${(item.amount / maxAmount) * 100}%` }}
                  title={`${item.month}: ${formatCurrency(item.amount)}`}
                />
                <span className="chart-month">{item.month}</span>
              </div>
            ))}
          </div>
        </article>
      </div>

      <section className="financeiro-bottom-panel">
        <button
          type="button"
          className="financeiro-bottom-trigger"
          aria-expanded={isHourlyPanelOpen}
          onClick={() => setIsHourlyPanelOpen((prev) => !prev)}
        >
          Valor por hora/aula
        </button>

        <div
          className={`financeiro-bottom-content ${
            isHourlyPanelOpen ? "is-open" : ""
          }`}
        >
          <div className="hourly-table-wrapper">
            <table className="hourly-table">
              <thead>
                <tr>
                  <th>Aluno</th>
                  <th>Aulas/semana</th>
                  <th>Duracao</th>
                  <th>Horas/mes (aprox.)</th>
                  <th>Valor por hora/aula</th>
                </tr>
              </thead>
              <tbody>
                {hourlyByStudent.map((row) => (
                  <tr key={row.id}>
                    <td>{row.name}</td>
                    <td>{row.weeklyClasses}</td>
                    <td>{row.classDurationMinutes} min</td>
                    <td>{row.monthlyHours.toFixed(1)} h</td>
                    <td>{formatCurrency(row.hourlyRate)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </section>
  );
}

export default FinanceiroSection;
