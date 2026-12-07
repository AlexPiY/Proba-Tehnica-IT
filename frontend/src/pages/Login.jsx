import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';
import { MailIcon, LockIcon } from '../components/Icons.jsx';

export default function Login() {
  const location = useLocation();
  const [email, setEmail] = useState(location.state?.email || '');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [info, setInfo] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate(location.state?.from || '/profile', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth">
      <section className="form-card">
        <h1>Bine ai revenit influencer IT!</h1>
        <form onSubmit={handleSubmit}>
          <label className="field">
            <MailIcon className="field__icon" />
            <input type="email" placeholder="E-mail" value={email}
              onChange={(e) => setEmail(e.target.value)} required />
          </label>
          <label className="field">
            <LockIcon className="field__icon" />
            <input type="password" placeholder="Password" value={password}
              onChange={(e) => setPassword(e.target.value)} required />
          </label>

          {error && <p className="msg msg--error">{error}</p>}
          <button className="btn btn--dark" disabled={loading}>{loading ? 'Se verifica...' : 'Log in'}</button>
        </form>
        <button type="button" className="link-btn" onClick={() => setInfo('Resetarea parolei nu este disponibila inca.')}>
          Forgot password
        </button>
        {info && <p className="form-card__info">{info}</p>}
        <p className="form-card__links">No account? <Link to="/register">Press here to sign up.</Link></p>
      </section>
    </div>
  );
}
