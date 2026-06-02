import { DASHBOARD_SECTIONS } from "../../data/dashboardSections.js";
import "./TopDashboard.css";

function TopDashboard({ activeSection, onSectionChange, onNewStudentClick }) {
  return (
    <header className="top-dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Class Tracker</h1>
        <button
          className="new-student-btn"
          type="button"
          onClick={onNewStudentClick}
        >
          Novo Aluno
        </button>
      </div>

      <nav className="dashboard-sections" aria-label="Seções principais">
        {DASHBOARD_SECTIONS.map((section) => (
          <button
            key={section.id}
            className={`dashboard-item ${
              activeSection === section.id ? "is-active" : ""
            }`}
            type="button"
            onClick={() => onSectionChange(section.id)}
          >
            {section.label}
          </button>
        ))}
      </nav>
    </header>
  );
}

export default TopDashboard;
