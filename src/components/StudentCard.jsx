import styles from "../styles/StudentCard.module.css";

function StudentCard({ student }) {
  return (
    <div className={styles.card}>
      <div className={styles.photoWrapper}>
        <img
          className={styles.photo}
          src={student.photo}
          alt={student.name}
        />
      </div>
      <div className={styles.info}>
        <h3 className={styles.name}>{student.name}</h3>
        <p className={styles.className}>{student.class}</p>
        <div className={styles.hobby}>
          <span className={styles.label}>Hobi:</span> {student.hobby}
        </div>
      </div>
    </div>
  );
}

export default StudentCard;
