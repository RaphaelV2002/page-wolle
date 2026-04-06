import { FortuneSection } from "./components/FortuneSection/FortuneSection";
import { ShareSection } from "./components/ShareSection/ShareSection";
import styles from "./App.module.scss";
import Header from "./components/Header/Header";
import ShareCard from "./components/ShareCard/ShareCard";

const shareCards = [
  {
    title: "Телеграм-канал",
    description:
      "Опубликуй пост о Hiro в своём Telegram-канале с активной аудиторией от 1000 подписчиков",
    buttonText: "Подробнее",
  },
  {
    title: "YouTube",
    description:
      "Сними видеообзор или короткий ролик о Hiro и получи до 90 дней бесплатного VPN",
    buttonText: "Узнать больше",
  },
  {
    title: "Twitter/X",
    description:
      "Напиши тред или пост о Hiro с ссылкой на наш сайт и подари подписчикам VPN",
    buttonText: "Показать условия",
  },
  {
    title: "Instagram",
    description:
      "Создай Reels или пост со ссылкой на Hiro в профиле с более чем 5000 подписчиков",
    buttonText: "Присоединиться",
  },
  {
    title: "Блог",
    description:
      "Напиши развёрнутую статью о Hiro на своём блоге и получи щедрое вознаграждение",
    buttonText: "Начать",
  },
  {
    title: "Reddit",
    description:
      "Поделись ссылкой на Hiro в тематических сабреддитах и получи бонусные дни VPN",
    buttonText: "Участвовать",
  },
];

function App() {
  return (
    <div className={styles.app}>
      <main className={styles.mainContent}>
        <Header />
        <div className={styles.content2}>
          <div className={styles.content}>
            <FortuneSection />
            <ShareSection />
          </div>
          <div className={styles.cardsGrid}>
            {shareCards.map((card, index) => (
              <ShareCard
                key={index}
                title={card.title}
                description={card.description}
                buttonText={card.buttonText}
              />
            ))}
          </div>
        </div>
        <footer className={styles.footer}>
          <p>&copy; 2023 Колесо фортуны. Все права защищены.</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
