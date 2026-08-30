"use client";

import { useState } from "react";
import { IconPin, IconClock, IconChat } from "./icons";

export default function Contact() {
  const [status, setStatus] = useState("idle");

  function handleSubmit(e) {
    e.preventDefault();
    setStatus("sent");
  }

  return (
    <section id="kontak" className="contact">
      <div className="container contact__inner">
        <div className="contact__info">
          <span className="eyebrow">Hubungi Kami</span>
          <h2>Mari mulai cerita tenun Anda</h2>
          <p className="contact__desc">
            Ada pertanyaan soal motif, ukuran, atau pesanan dalam jumlah
            besar? Tim kami siap membantu Anda menemukan kain yang tepat.
          </p>

          <div className="contact__list">
            <div className="contact__item">
              <IconPin />
              <div>
                <strong>Sanggar Tenun Cerita</strong>
                <p>Jl. Trans Flores No. 12, Larantuka, NTT 86213</p>
              </div>
            </div>
            <div className="contact__item">
              <IconClock />
              <div>
                <strong>Jam Layanan</strong>
                <p>Senin – Sabtu, 08.00 – 17.00 WITA</p>
              </div>
            </div>
            <div className="contact__item">
              <IconChat />
              <div>
                <strong>WhatsApp</strong>
                <p>+62 812-0000-0000</p>
              </div>
            </div>
          </div>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <div className="form__row">
            <label htmlFor="nama">Nama</label>
            <input id="nama" name="nama" type="text" required placeholder="Nama lengkap Anda" />
          </div>
          <div className="form__row">
            <label htmlFor="kontak">No. WhatsApp / Email</label>
            <input id="kontak" name="kontak" type="text" required placeholder="0812xxxxxxx" />
          </div>
          <div className="form__row">
            <label htmlFor="pesan">Pesan</label>
            <textarea
              id="pesan"
              name="pesan"
              rows={4}
              required
              placeholder="Ceritakan motif, jumlah, atau kebutuhan Anda"
            />
          </div>
          <button type="submit" className="btn btn--primary">
            Kirim Pesan
          </button>
          {status === "sent" && (
            <p style={{ fontSize: "0.85rem", color: "#7a4a2b" }}>
              Terkirim. Tim kami akan menghubungi Anda segera.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
