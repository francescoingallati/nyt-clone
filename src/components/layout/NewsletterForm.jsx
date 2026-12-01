import { useState } from 'react';
import styles from './NewsletterForm.module.css';

function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      setError('Inserisci la tua email.');
      return;
    }
    if (!emailRegex.test(email)) {
      setError('Email non valida.');
      return;
    }

    setError('');
    setSuccess(true);
    setEmail('');
  }

  if (success) {
    return <p className={styles.success}>Grazie! Sei iscritto alla newsletter.</p>;
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <label htmlFor="newsletter-email" className={styles.label}>
        Iscriviti alla newsletter
      </label>
      <div className={styles.row}>
        <input
          id="newsletter-email"
          className={styles.field}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="nome@esempio.com"
        />
        <button className={styles.button} type="submit">Iscriviti</button>
      </div>
      {error && <p className={styles.error}>{error}</p>}
    </form>
  );
}
export default NewsletterForm;
