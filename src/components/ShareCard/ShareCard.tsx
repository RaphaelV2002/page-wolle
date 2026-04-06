import FortuneButton from "../FortuneSection/FortuneButton/FortuneButton";
import AvailableBadge from "../AvailableBadge/AvailableBadge";
import styles from "./ShareCard.module.scss";

export interface ShareCardProps {
  title: string;
  description: string;
  buttonText: string;
}

export function ShareCard({ title, description, buttonText }: ShareCardProps) {
  return (
    <article className={styles.shareCard}>
      <AvailableBadge />
      <div className={styles.body}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>
      <FortuneButton
        text={buttonText}
        onClick={() => {}}
        className={styles.button}
      />
    </article>
  );
}

export default ShareCard;
