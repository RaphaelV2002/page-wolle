import { useState } from "react";
import styles from "./Header.module.scss";
import Left from "./Left/Left";
import Right from "./Right/Right";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <button
        className={`${styles.burger} ${isMenuOpen ? styles.burgerActive : ""}`}
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="Открыть меню"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
      <Left />
      <button className={styles.button}>Скачать</button>
      <Right />

      <div
        className={`${styles.mobileMenu} ${isMenuOpen ? styles.mobileMenuOpen : ""}`}
      >
        <Left />
        <button className={styles.button}>Скачать</button>
        <Right />
      </div>
    </header>
  );
}

export default Header;
