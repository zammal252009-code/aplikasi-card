import { useState } from "react";
import students from "./data";
import StudentCard from "./components/StudentCard";
import styles from "./styles/App.module.css";

function App() {
  const [search, setSearch] = useState("");

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Daftar Siswa XI RPL</h1>
        <p className={styles.subtitle}>Buku Tahunan Angkatan 2025/2026</p>
      </header>

      <div className={styles.searchWrapper}>
        <input
          className={styles.searchInput}
          type="text"
          placeholder="Cari nama siswa..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className={styles.grid}>
        {filteredStudents.length > 0 ? (
          filteredStudents.map((student) => (
            <StudentCard key={student.id} student={student} />
          ))
        ) : (
          <p className={styles.empty}>Siswa tidak ditemukan</p>
        )}
      </div>

      <footer className={styles.footer}>
        &copy; 2026 XI RPL - All Rights Reserved
      </footer>
    </div>
  );
}

export default App;
