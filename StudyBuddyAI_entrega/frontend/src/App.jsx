import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { getSubjects, createSubject, getTasks, createTask, getExams, createExam, getRecommendations } from "./services/api";
import "./style.css";

function App() {
  const [subjects, setSubjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [exams, setExams] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [subjectName, setSubjectName] = useState("");
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [examTitle, setExamTitle] = useState("");
  const [examDate, setExamDate] = useState("");

  const loadData = async () => {
    setSubjects(await getSubjects());
    setTasks(await getTasks());
    setExams(await getExams());
    setRecommendations(await getRecommendations());
  };

  useEffect(() => { loadData(); }, []);

  const addSubject = async (e) => {
    e.preventDefault();
    await createSubject({ name: subjectName });
    setSubjectName("");
    loadData();
  };

  const addTask = async (e) => {
    e.preventDefault();
    await createTask({ title: taskTitle, dueDate: taskDate, completed: false });
    setTaskTitle("");
    setTaskDate("");
    loadData();
  };

  const addExam = async (e) => {
    e.preventDefault();
    await createExam({ title: examTitle, examDate });
    setExamTitle("");
    setExamDate("");
    loadData();
  };

  return (
    <main className="container">
      <header className="hero">
        <h1>StudyBuddy AI</h1>
        <p>Organiza asignaturas, tareas, exámenes y recomendaciones sin login ni registro.</p>
      </header>

      <section className="grid">
        <article className="card">
          <h2>Asignaturas</h2>
          <form onSubmit={addSubject}>
            <input value={subjectName} onChange={e => setSubjectName(e.target.value)} placeholder="Nombre de asignatura" />
            <button>Guardar asignatura</button>
          </form>
          <ul>{subjects.map(s => <li key={s.id}>{s.name}</li>)}</ul>
        </article>

        <article className="card">
          <h2>Tareas</h2>
          <form onSubmit={addTask}>
            <input value={taskTitle} onChange={e => setTaskTitle(e.target.value)} placeholder="Título de tarea" />
            <input type="date" value={taskDate} onChange={e => setTaskDate(e.target.value)} />
            <button>Guardar tarea</button>
          </form>
          <ul>{tasks.map(t => <li key={t.id}>{t.title} - {t.dueDate}</li>)}</ul>
        </article>

        <article className="card">
          <h2>Exámenes</h2>
          <form onSubmit={addExam}>
            <input value={examTitle} onChange={e => setExamTitle(e.target.value)} placeholder="Título del examen" />
            <input type="date" value={examDate} onChange={e => setExamDate(e.target.value)} />
            <button>Guardar examen</button>
          </form>
          <ul>{exams.map(ex => <li key={ex.id}>{ex.title} - {ex.examDate}</li>)}</ul>
        </article>

        <article className="card highlight">
          <h2>Recomendaciones</h2>
          <ul>{recommendations.map((r, i) => <li key={i}>{r.message}</li>)}</ul>
        </article>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
