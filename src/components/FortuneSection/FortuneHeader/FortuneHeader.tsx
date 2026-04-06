import { forwardRef } from "react";
import Star from "../FortuneDrum/PrizesSVGs/Star";
import styles from "./FortuneHeader.module.scss";

interface FortuneHeaderProps {
  isWinner?: boolean;
}

export const FortuneHeader = forwardRef<SVGSVGElement, FortuneHeaderProps>(({ isWinner }, ref) => {
  return (
    <div className={styles.header}>
      <div className={styles.textContainer}>
        <h1 className={styles.title}>Колесо Фортуны</h1>
        <p className={styles.subtitle}>
          Испытайте удачу раз в день
          <br />
          и выигрывайте бонусы для VPN!
        </p>
      </div>
      <Star ref={ref} className={styles.star} />
    </div>
  );
});

export default FortuneHeader;
