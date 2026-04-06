// components/Footer/Footer.tsx
import {
  IOSIcon,
  AndroidIcon,
  AndroidTVIcon,
  WindowsIcon,
  MacOSIcon,
  LinuxIcon,
  SBPIcon,
  SberpayIcon,
  TinkoffPayIcon,
  CardIcon,
  CryptoIcon,
  TelegramIcon,
} from "./Icons";
import styles from "./Footer.module.scss";

const Footer = () => {
  const footerLinks = {
    company: [
      { name: "О нас", href: "#" },
      { name: "FAQ", href: "#" },
      { name: "Тарифы", href: "#" },

      { name: "Блог", href: "#" },
      { name: "Роутеры", href: "#" },

      { name: "Партнёрам", href: "#" },
      { name: "Аккаунт", href: "#" },
    ],
    products: [
      { name: "iOS", href: "#", icon: IOSIcon },
      { name: "Android", href: "#", icon: AndroidIcon },
      { name: "Android TV", href: "#", icon: AndroidTVIcon },
      { name: "Windows", href: "#", icon: WindowsIcon },
      { name: "Mac OS", href: "#", icon: MacOSIcon },
      { name: "Linux", href: "#", icon: LinuxIcon },
    ],
    payments: [
      { name: "СБП", href: "#", icon: SBPIcon },
      { name: "Sberpay", href: "#", icon: SberpayIcon },
      { name: "Tinkoff Pay", href: "#", icon: TinkoffPayIcon },
      { name: "Банковская карта", href: "#", icon: CardIcon },
      { name: "Криптовалюта", href: "#", icon: CryptoIcon },
    ],
    support: [
      { name: "Telegram", href: "#" },

      { name: "Публичная оферта", href: "#" },

      { name: "Пользовательское соглашение", href: "#" },
    ],
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Main footer grid */}
        <div className={styles.grid}>
          <div className={styles.col}>
            <h4>Компания</h4>
            <ul className={styles.links}>
              {footerLinks.company.map((link, idx) => (
                <li key={idx}>
                  <a href={link.href}>{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <h4>Продукты</h4>
            <ul className={styles.links}>
              {footerLinks.products.map((link, idx) => {
                const Icon = link.icon;
                return (
                  <li key={idx}>
                    <a href={link.href} className={styles.iconLink}>
                      {Icon && <Icon />}
                      {link.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className={styles.col}>
            <h4>Способы оплаты</h4>
            <ul className={styles.links}>
              {footerLinks.payments.map((link, idx) => {
                const Icon = link.icon;
                return (
                  <li key={idx}>
                    <a href={link.href} className={styles.iconLink}>
                      {Icon && <Icon />}
                      {link.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className={styles.col}>
            <h4>Поддержка</h4>
            <ul className={styles.links}>
              <a
                href={footerLinks.support[0].href}
                className={styles.telegramButton}
              >
                <span>{footerLinks.support[0].name}</span>
                <TelegramIcon />
              </a>
              {footerLinks.support.slice(1).map((link, idx) => (
                <li key={idx}>
                  <a href={link.href}>{link.name}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© 2025 Wolle Development Limited. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
