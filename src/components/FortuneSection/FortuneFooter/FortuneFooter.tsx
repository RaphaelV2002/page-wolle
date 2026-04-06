import styles from "./FortuneFooter.module.scss";
import FortuneProgressBar from "./FortuneProgressBar/FortuneProgressBar";

export function FortuneFooter() {
  const currentStep = 7;

  return (
    <div className={styles.footer}>
      <div className={styles.textContainer}>
        <p className={styles.subtitle}>
          Крути колесо 7 дней подряд без пропусков и получи на 7-й день
          гарантированный 1 день подписки!
        </p>
      </div>
      <FortuneProgressBar currentStep={currentStep} />
    </div>
  );
}

export default FortuneFooter;
