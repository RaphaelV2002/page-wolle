import { useState, useRef, useEffect } from "react";
import styles from "./LanguageSelect.module.scss";
import ArrowDown from "../ArrowDown/ArrowDown";

const languages = [
  { code: "RU", label: "РУ" },
  { code: "EN", label: "EN" },
];

export function LanguageSelect() {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(languages[0]);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={styles.selectWrapper} ref={ref}>
      <button
        className={styles.select}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{selected.label}</span>
        <ArrowDown className={isOpen ? styles.rotated : ""} />
      </button>
      {isOpen && (
        <div className={styles.dropdown}>
          {languages.map((lang) => (
            <button
              key={lang.code}
              className={styles.option}
              onClick={() => {
                setSelected(lang);
                setIsOpen(false);
              }}
            >
              {lang.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default LanguageSelect;