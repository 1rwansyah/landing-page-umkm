const TESTIMONIALS = [
  {
    quote:
      "Kainnya adem dan motifnya autentik, jauh dari kesan pasaran. Saya jadi tahu cerita di balik setiap corak yang saya pakai.",
    name: "Ratna Dewi",
    place: "Jakarta",
  },
  {
    quote:
      "Pesan custom untuk seragam komunitas kami, prosesnya rapi dan hasilnya melebihi ekspektasi. Warna alami tetap awet setelah dicuci berkali-kali.",
    name: "Andi Prasetyo",
    place: "Surabaya",
  },
  {
    quote:
      "Ikut kelas menenun bareng tim kantor, jadi lebih menghargai proses di balik selembar kain tenun. Pengalaman yang berkesan.",
    name: "Sari Handayani",
    place: "Bandung",
  },
];

export default function Testimonials() {
  return (
    <section id="testimoni" className="testimonials">
      <div className="container">
        <div className="testimonials__head">
          <span className="eyebrow eyebrow--light">Kata Mereka</span>
          <h2>Cerita dari yang sudah memakai</h2>
        </div>

        <div className="testimonials__grid">
          {TESTIMONIALS.map((t) => (
            <div className="tag-card" key={t.name}>
              <p className="tag-card__quote">&ldquo;{t.quote}&rdquo;</p>
              <div className="tag-card__who">
                {t.name}
                <span>{t.place}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
