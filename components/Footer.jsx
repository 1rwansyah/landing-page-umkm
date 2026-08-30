import { IconInstagram, IconWhatsapp } from "./icons";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="stitch-divider stitch-divider--dark" />
      <div className="container footer__inner">
        <div>
          <div className="footer__brand">
            Tenun <span>Cerita</span>
          </div>
          <p className="footer__tag">
            Menenun tradisi, menjahit cerita — dari pengrajin Flores Timur
            untuk seluruh Nusantara.
          </p>
        </div>

        <div>
          <h4>Jelajahi</h4>
          <ul className="footer__links">
            <li>
              <a href="#tentang">Tentang Kami</a>
            </li>
            <li>
              <a href="#layanan">Layanan</a>
            </li>
            <li>
              <a href="#testimoni">Testimoni</a>
            </li>
            <li>
              <a href="#kontak">Kontak</a>
            </li>
          </ul>
        </div>

        <div>
          <h4>Terhubung</h4>
          <ul className="footer__links">
            <li>
              <a
                href="https://wa.me/6281200000000"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
              >
                <IconWhatsapp width={16} height={16} /> WhatsApp
              </a>
            </li>
            <li>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
              >
                <IconInstagram width={16} height={16} /> Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© 2026 Tenun Cerita. Dibuat dengan bangga di Indonesia.</span>
        <span>Situs oleh Tenun Cerita</span>
      </div>
    </footer>
  );
}
