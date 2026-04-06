import { FortuneSection } from "./components/FortuneSection/FortuneSection";
import { ShareSection } from "./components/ShareSection/ShareSection";
import styles from "./App.module.scss";
import Header from "./components/Header/Header";
import ShareCard from "./components/ShareCard/ShareCard";
import Footer from "./components/Footer/Footer";
import {
  ShareIcon,
  TelegramIcon,
  GooglePlayIcon,
} from "./components/ShareCard/Icons";

const shareCards = [
  {
    title: "оставь отзыв",
    description:
      "Поделитесь своим мнением о HiroVPN и  получите 3 дня VPN бесплатно!",
    buttonText: "Оставить отзыв",
  },
  {
    title: "Поделиться с Друзьями",
    description: "Пригласите друга в HiroVPN и получите 1 день VPN бесплатно!",
    buttonText: "Поделиться",
    icon: <ShareIcon />,
  },
  {
    title: "Поддержите нас лайками",
    description:
      "Поставьте лайки 5 комментариям, с которыми вы согласны, и мы подарим вам 2 дня VPN бесплатно!",
    buttonText: "поддержать",
    icon: <GooglePlayIcon />,
  },
  {
    title: "Оцени нас в Google Картах",
    description: "Поделись впечатлением и получи 1 день VPN в подарок!",
    buttonText: "оценить",
  },
  {
    title: "Оцени нас в ЯНДЕКС Картах",
    description: "Поделись впечатлением и получи 1 день VPN в подарок!",
    buttonText: "оценить",
  },
  {
    title: "Подписаться на TG-канал ",
    description:
      "Подпишитесь на канал HIroVPN - получайте новости и апдейты самыми первыми, а так же 1 день VPN бесплатно!",
    buttonText: "подписаться",
    icon: <TelegramIcon />,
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
                icon={card.icon}
              />
            ))}
          </div>
        </div>

        <Footer />
      </main>
    </div>
  );
}

export default App;