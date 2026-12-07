import { useEffect, useState } from 'react';
import { getTopVlogs } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import VlogCard from '../components/VlogCard.jsx';
import logo from '../assets/logo.svg';

export default function Home() {
  const { user } = useAuth();
  const [top, setTop] = useState([]);

  useEffect(() => {
    getTopVlogs(3).then(setTop).catch(() => setTop([]));
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero__brand">
          <img className="hero__logo" src={logo} alt="" />
          <h1 className="hero__title">VLOGS</h1>
        </div>
      </section>

      <p className="banner">
        {user ? 'Ai intrat in cont! Hatz cu vlog' : 'Bine ai venit la platforma de vloguri a departamentului de IT!'}
      </p>

      {top.length > 0 && (
        <section className="panel panel--navy home-top">
          <h2 className="panel__title">MOST LIKED</h2>
          <div className="grid grid--3">
            {top.map((v) => <VlogCard key={v._id} vlog={v} />)}
          </div>
        </section>
      )}
    </>
  );
}
