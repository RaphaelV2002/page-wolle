import { type ReactNode } from "react";
import FortuneButton from "../FortuneSection/FortuneButton/FortuneButton";
import AvailableBadge from "../AvailableBadge/AvailableBadge";
import styles from "./ShareCard.module.scss";

export interface ShareCardProps {
  title: string;
  description: string;
  buttonText: string;
  icon?: ReactNode;
}

export function ShareCard({ title, description, buttonText, icon }: ShareCardProps) {
  return (
    <article className={styles.shareCard}>
      <AvailableBadge />
      <div className={styles.body}>
        <p className={styles.title}>{title}</p>
        <p className={styles.description}>{description}</p>
      </div>
      <FortuneButton
        text={buttonText}
        onClick={() => {}}
        className={styles.button}
        icon={icon}
      />
    </article>
  );
}

export default ShareCard;
