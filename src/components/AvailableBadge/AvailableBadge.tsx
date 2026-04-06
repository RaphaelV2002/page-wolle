import styles from "./AvailableBadge.module.scss";

interface AvailableBadgeProps {
  text?: string;
  onClick?: () => void;
}

export function AvailableBadge({ text = "Доступен", onClick }: AvailableBadgeProps) {
  return (
    <button className={styles.badge} onClick={onClick} type="button">
      {text}
    </button>
  );
}

export default AvailableBadge;
