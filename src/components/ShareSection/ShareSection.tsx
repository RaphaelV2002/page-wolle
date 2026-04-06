import FortuneButton from "../FortuneSection/FortuneButton/FortuneButton";
import AvailableBadge from "../AvailableBadge/AvailableBadge";
import styles from "./ShareSection.module.scss";

export function ShareSection() {
  return (
    <section className={styles.shareSection}>
      <AvailableBadge />
      <div className={styles.body}>
        <h2 className={styles.title}>Расскажи о Hiro</h2>
        <p className={styles.description}>
          Просто напиши пост/статью о нас в крупном канале или на своей странице
          в соцсетях со ссылкой на нас.
          <br />
          Пришли ссылку на пост/статью — и мы начислим тебе от 15 до 90 дней VPN
          бесплатно!
          <br />
          Чем больше охват, тем длиннее подарок!
        </p>
      </div>
      <FortuneButton
        text="Отправить ссылки"
        onClick={() => {}}
        className={styles.button}
      />
    </section>
  );
}

export default ShareSection;
