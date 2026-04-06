import styles from "./Right.module.scss";
import LanguageSelect from "./LanguageSelect/LanguageSelect";

export function Right() {
  return (
    <div className={styles.right}>
      <button>Блог</button>
      <button className={styles.button}>Аккаунт</button>
      <LanguageSelect />
    </div>
  );
}

export default Right;
