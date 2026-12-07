import ig from '../assets/instagram.svg';
import fb from '../assets/facebook.svg';
import yt from '../assets/youtube.svg';
import tw from '../assets/twitch.svg';

const socials = [
  { href: 'https://www.instagram.com/lsacbucuresti/', icon: ig, label: 'Instagram' },
  { href: 'https://www.facebook.com/LsacBucuresti/', icon: fb, label: 'Facebook' },
  { href: 'https://www.youtube.com/user/LSACBucuresti', icon: yt, label: 'YouTube' },
  { href: null, icon: tw, label: 'Twitch' },
];
	
export default function Footer() {
  return (
    <footer className="footer">
      <nav className="footer__social">
        {socials.map((s) =>
          s.href ? (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
              <img src={s.icon} alt="" />
            </a>
          ) : (
            <button key={s.label} type="button" className="footer__icon-btn" aria-label={s.label}>
              <img src={s.icon} alt="" />
            </button>
          )
        )}
      </nav>
      <p className="footer__contact">(c) {new Date().getFullYear()} Vlog IT - LSAC Bucuresti</p>
    </footer>
  );
}
