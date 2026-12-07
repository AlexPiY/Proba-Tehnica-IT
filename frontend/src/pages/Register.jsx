import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { register } from '../api/client.js';
import { UserIcon, PhoneIcon, MailIcon, LockIcon } from '../components/Icons.jsx';

const PHONE_REGEX = /^(\+40|0)7\d{8}$/;
const empty = { name: '', phone: '', email: '', password: '', confirmPassword: '' };

const fields = [
  { name: 'name', placeholder: 'Full name', Icon: UserIcon },
  { name: 'phone', placeholder: 'Telephone', type: 'tel', Icon: PhoneIcon },
  { name: 'email', placeholder: 'E-mail', type: 'email', Icon: MailIcon },
  { name: 'password', placeholder: 'Password', type: 'password', Icon: LockIcon },
  { name: 'confirmPassword', placeholder: 'Confirm Password', type: 'password', Icon: LockIcon },
];

export default function Register() {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  function validate() {
    if (!form.name || !form.email || !form.password) return 'Completeaza toate campurile.';
    if (form.phone && !PHONE_REGEX.test(form.phone)) return 'Telefon invalid (ex: 0712345678).';
    if (form.password.length < 6) return 'Parola trebuie sa aiba minim 6 caractere.';
    if (form.password !== form.confirmPassword) return 'Parolele nu coincid.';
    return '';
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    const problem = validate();
    if (problem) return setError(problem);

    setLoading(true);
    try {
      await register(form);
      setSuccess('Cont creat! Te redirectionam la login...');
      setTimeout(() => navigate('/login', { state: { email: form.email } }), 1200);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth">
      <section className="form-card">
        <h1>Pregatit sa devii influencer IT?</h1>
        <form onSubmit={handleSubmit} noValidate>
          {fields.map(({ name, placeholder, type = 'text', Icon }) => (
            <label key={name} className="field">
              <Icon className="field__icon" />
              <input name={name} type={type} placeholder={placeholder} value={form[name]} onChange={handleChange} />
            </label>
          ))}

          {error && <p className="msg msg--error">{error}</p>}
          {success && <p className="msg msg--success">{success}</p>}

          <button className="btn btn--dark" disabled={loading}>{loading ? 'Se creeaza...' : 'Sign up'}</button>
        </form>
        <p className="form-card__links">Ai deja cont? <Link to="/login">Log in</Link></p>
      </section>
    </div>
  );
}
