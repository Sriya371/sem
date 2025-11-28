import React, { useState, useEffect } from "react";
import "./App.css";

const studentsData = [
  { name: "Amit", subject: "Math", score: 78 },
  { name: "Riya", subject: "Science", score: 92 },
  { name: "John", subject: "English", score: 85 },
  { name: "Sara", subject: "Math", score: 66 },
  { name: "Vikram", subject: "Science", score: 73 },
  { name: "Lina", subject: "English", score: 95 },
];

export default function App() {
  const [students, setStudents] = useState(studentsData);
  const [sortConfig, setSortConfig] = useState({ key: null, ascending: true });
  const [subjectFilter, setSubjectFilter] = useState("all");
  const [minScore, setMinScore] = useState(0);
  const [maxScore, setMaxScore] = useState(100);

  useEffect(() => {
    applyFilters();
  }, [subjectFilter, minScore, maxScore]);

  const sortTable = (column) => {
    const ascending = sortConfig.key === column ? !sortConfig.ascending : true;
    setSortConfig({ key: column, ascending });

    const sorted = [...students].sort((a, b) => {
      if (a[column] < b[column]) return ascending ? -1 : 1;
      if (a[column] > b[column]) return ascending ? 1 : -1;
      return 0;
    });

    setStudents(sorted);
  };

  const applyFilters = () => {
    const filtered = studentsData.filter((s) => {
      const subjectMatch = subjectFilter === "all" || s.subject === subjectFilter;
      const scoreMatch = s.score >= minScore && s.score <= maxScore;
      return subjectMatch && scoreMatch;
    });
    setStudents(filtered);
  };

  return (
    <div className="container">
      <h1>Student Marks Table</h1>

      <div className="controls">
        <div>
          <label>Filter by Subject:</label>
          <select value={subjectFilter} onChange={(e) => setSubjectFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="Math">Math</option>
            <option value="Science">Science</option>
            <option value="English">English</option>
          </select>
        </div>

        <div>
          <label>Min Score:</label>
          <input
            type="number"
            value={minScore}
            onChange={(e) => setMinScore(Number(e.target.value))}
          />
        </div>

        <div>
          <label>Max Score:</label>
          <input
            type="number"
            value={maxScore}
            onChange={(e) => setMaxScore(Number(e.target.value))}
          />
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th onClick={() => sortTable("name")}>Name</th>
            <th onClick={() => sortTable("subject")}>Subject</th>
            <th onClick={() => sortTable("score")}>Score</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, idx) => (
            <tr key={idx}>
              <td>{s.name}</td>
              <td>{s.subject}</td>
              <td>{s.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
