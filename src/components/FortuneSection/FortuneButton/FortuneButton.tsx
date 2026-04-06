import { type ReactNode } from 'react';
import styles from "./FortuneButton.module.scss";
import GiftIcon from "../FortuneDrum/PrizesSVGs/GiftIcon";


interface FortuneButtonProps {
  onClick: () => void;
  disabled?: boolean;
  text?: string;
  icon?: ReactNode;
  className?: string;
}

export function FortuneButton({ 
  onClick, 
  disabled = false, 
  text = "ИСПЫТАТЬ УДАЧУ",
  icon,
  className = ''
}: FortuneButtonProps) {
  return (
    <button
      className={`${styles.spinButton} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {text}
      {icon && <span className={styles.buttonIcon}>{icon}</span>}
    </button>
  );
}

export default FortuneButton;
