import GiftMask2 from "../../FortuneDrum/PrizesSVGs/GiftMask2";
import styles from "./FortuneProgressBar.module.scss";

interface FortuneProgressBarProps {
  currentStep: number;
}

export function FortuneProgressBar({ currentStep }: FortuneProgressBarProps) {
  const totalSteps = 7;

  return (
    <div className={styles.progressBarContainer}>
      <div className={styles.progressBar}>
        {Array.from({ length: totalSteps }, (_, i) => i + 1).map((step) => (
          <div
            key={step}
            className={`${styles.stepNumber} ${step <= currentStep ? styles.active : ""} ${step === currentStep ? styles.current : ""}`}
          >
            <p> {step}</p>
            {step === totalSteps && (
              <GiftMask2 className={styles.giftMaskWrapper} />
            )}
          </div>
        ))}

        {/* Линия прогресса */}
        <div className={styles.progressLine}>
          <div
            className={styles.progressFill}
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      {/* GiftMask2 позади */}
    </div>
  );
}

export default FortuneProgressBar;
