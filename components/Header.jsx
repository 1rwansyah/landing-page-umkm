"use client";

import { useState } from "react";

const LINKS = [
  { href: "#tentang", label: "Tentang" },
  { href: "#layanan", label: "Layanan" },
  { href: "#testimoni", label: "Testimoni" },
  { href: "#kontak", label: "Kontak" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#beranda" className="brand">
          Tenun <span className="brand__mark">Cerita</span>
        </a>

        <nav className="nav" aria-label="Navigasi utama">
          <ul className="nav__links">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
          <a href="#kontak" className="btn btn--primary">
            Pesan Sekarang
          </a>

          <button
            className="nav__toggle"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span
              style={{
                transform: open ? "translateY(7px) rotate(45deg)" : "none",
              }}
            />
            <span style={{ opacity: open ? 0 : 1 }} />
            <span
              style={{
                transform: open ? "translateY(-7px) rotate(-45deg)" : "none",
              }}
            />
          </button>
        </nav>
      </div>

      <div className="nav__mobile" data-open={open}>
        {LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <a
          href="#kontak"
          className="btn btn--primary"
          onClick={() => setOpen(false)}
        >
          Pesan Sekarang
        </a>
      </div>
    </header>
  );
}
