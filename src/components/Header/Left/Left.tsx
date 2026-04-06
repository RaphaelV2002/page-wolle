import styles from "./Left.module.scss";
import DrumLogo from "./DrumLogo/DrumLogo";

export function Left() {
  return (
    <div className={styles.left}>
      <DrumLogo />

      <button>FAQ</button>
      <button>Тарифы</button>
    </div>
  );
}

export default Left;
