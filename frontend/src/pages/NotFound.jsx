import { Link } from 'react-router';

export default function NotFound() {
  return (
    <section className="center">
      <h1>404</h1>
      <p>Pagina nu exista.</p>
      <Link to="/" className="btn">Inapoi acasa</Link>
    </section>
  );
}
