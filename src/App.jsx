import { useEffect, useState } from "react";
import TopDashboard from "./components/dashboard/TopDashboard.jsx";
import AulasSection from "./components/sections/AulasSection.jsx";
import AlunosSection from "./components/sections/AlunosSection.jsx";
import FinanceiroSection from "./components/sections/FinanceiroSection.jsx";
import NewStudentModal from "./components/students/NewStudentModal.jsx";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "/api";

function App() {
  const [activeSection, setActiveSection] = useState("aulas");
  const [students, setStudents] = useState([]);
  const [isNewStudentModalOpen, setIsNewStudentModalOpen] = useState(false);
  const [isLoadingStudents, setIsLoadingStudents] = useState(true);
  const [loadError, setLoadError] = useState("");

  const loadStudents = async () => {
    setLoadError("");
    setIsLoadingStudents(true);
    try {
      const response = await fetch(`${API_BASE_URL}/students`);
      if (!response.ok) {
        throw new Error("Não foi possível carregar os alunos.");
      }
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      setLoadError(String(error.message || error));
    } finally {
      setIsLoadingStudents(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const updateStudent = async (studentId, updates) => {
    const response = await fetch(`${API_BASE_URL}/students/${studentId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates)
    });

    if (!response.ok) {
      throw new Error("Falha ao atualizar aluno.");
    }

    await loadStudents();
  };

  const removeStudent = async (studentId) => {
    const response = await fetch(`${API_BASE_URL}/students/${studentId}`, {
      method: "DELETE"
    });

    if (!response.ok) {
      throw new Error("Falha ao remover aluno.");
    }

    await loadStudents();
  };

  const createStudent = async (student) => {
    const response = await fetch(`${API_BASE_URL}/students`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(student)
    });

    if (!response.ok) {
      throw new Error("Falha ao cadastrar novo aluno.");
    }

    await loadStudents();
    setActiveSection("alunos");
  };

  return (
    <main className="app">
      <TopDashboard
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        onNewStudentClick={() => setIsNewStudentModalOpen(true)}
      />

      {isLoadingStudents && (
        <section className="placeholder-section">Carregando dados...</section>
      )}

      {!isLoadingStudents && loadError && (
        <section className="placeholder-section">
          Erro ao carregar dados da API: {loadError}
        </section>
      )}

      {!isLoadingStudents && !loadError && activeSection === "aulas" && (
        <AulasSection students={students} />
      )}

      {!isLoadingStudents && !loadError && activeSection === "alunos" && (
        <AlunosSection
          students={students}
          onUpdateStudent={updateStudent}
          onRemoveStudent={removeStudent}
        />
      )}

      {!isLoadingStudents && !loadError && activeSection === "financeiro" && (
        <FinanceiroSection students={students} />
      )}

      <NewStudentModal
        isOpen={isNewStudentModalOpen}
        onClose={() => setIsNewStudentModalOpen(false)}
        onCreateStudent={createStudent}
      />
    </main>
  );
}

export default App;

