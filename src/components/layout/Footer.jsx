import styles from './Footer.module.css';
import NewsletterForm from './NewsletterForm';

function Footer() {
  return (
    <footer className={styles.footer}>
      <NewsletterForm />
      <p>© 2026 NYT Clone, progetto didattico</p>
    </footer>
  );
}
export default Footer;