import type { CSSProperties, ComponentType } from "react";
import styles from "./FortuneCard.module.scss";

interface IconProps {
  className?: string;
}

interface FortuneCardProps {
  topLabel: string;
  bottomLabel: string;
  Icon?: ComponentType<IconProps>;
  style?: CSSProperties;
}

export function FortuneCard({ topLabel, bottomLabel, Icon, style }: FortuneCardProps) {
  return (
    <div className={styles.card} style={style}>
      <div className={styles.cardContent}>
        <span className={styles.topLabel}>{topLabel}</span>
        {Icon && <Icon />}
        <span className={styles.bottomLabel}>{bottomLabel}</span>
      </div>
    </div>
  );
}

export default FortuneCard;
