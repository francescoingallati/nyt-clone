import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { login } from '../store/authSlice';
import styles from './Login.module.css';
import { isValidEmail } from '../utils/validation';

function Login() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from || '/';

  function handleSubmit(e) {
    e.preventDefault(); 

    if (name.trim() === '') {
      setError('Inserisci il tuo nome.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Inserisci un indirizzo email valido.');
      return;
    }

    dispatch(login({ name: name.trim(), email }));
    navigate(from, { replace: true });
  }

  return (
    <section className={styles.login}>
      <h1>Accedi</h1>
      <p className={styles.note}>Login didattico: i dati restano solo nel tuo browser.</p>

      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <label>
          Nome
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        {error && <p className={styles.error}>{error}</p>}

        <button type="submit">Accedi</button>
      </form>
    </section>
  );
}
export default Login;
