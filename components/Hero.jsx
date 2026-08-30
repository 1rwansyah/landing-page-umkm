function WovenVisual() {
  return (
    <svg
      viewBox="0 0 480 500"
      className="hero__visual"
      role="img"
      aria-label="Ilustrasi motif tenun ikat berwarna soga, tarum, dan kunyit"
    >
      <defs>
        <clipPath id="blob">
          <path d="M240 30c86 0 176 26 196 108 18 76-18 168-104 208-84 39-192 30-244-40C34 240 26 140 78 78 120 28 176 30 240 30z" />
        </clipPath>
        <pattern
          id="weave"
          width="28"
          height="28"
          patternUnits="userSpaceOnUse"
        >
          <rect width="28" height="28" fill="#ede4d3" />
          <rect x="0" y="0" width="14" height="28" fill="#c79a3d" opacity="0.9" />
          <rect x="0" y="0" width="28" height="14" fill="#7a4a2b" opacity="0.55" />
        </pattern>
      </defs>

      <g clipPath="url(#blob)">
        <rect width="480" height="500" fill="url(#weave)" />
        <rect width="480" height="500" fill="#29344a" opacity="0.06" />
        {/* garis diagonal benang lungsi & pakan */}
        {Array.from({ length: 14 }).map((_, i) => (
          <line
            key={`d1-${i}`}
            x1={-100 + i * 45}
            y1="0"
            x2={i * 45}
            y2="500"
            stroke="#2a211a"
            strokeOpacity="0.06"
            strokeWidth="10"
          />
        ))}
      </g>

      {/* medali motif tengah, mengacu pada motif geometris tenun ikat */}
      <g transform="translate(240 268)">
        <circle r="72" fill="none" stroke="#ede4d3" strokeWidth="2" />
        <circle r="72" fill="none" stroke="#2a211a" strokeOpacity="0.15" strokeWidth="1" strokeDasharray="3 5" />
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i * Math.PI) / 4;
          const x = Math.cos(angle) * 46;
          const y = Math.sin(angle) * 46;
          return (
            <rect
              key={i}
              x={x - 6}
              y={y - 6}
              width="12"
              height="12"
              fill="#ede4d3"
              transform={`rotate(45 ${x} ${y})`}
            />
          );
        })}
        <circle r="16" fill="#ede4d3" />
        <circle r="16" fill="none" stroke="#7a4a2b" strokeWidth="1.5" />
      </g>

      <path
        d="M240 30c86 0 176 26 196 108 18 76-18 168-104 208-84 39-192 30-244-40C34 240 26 140 78 78 120 28 176 30 240 30z"
        fill="none"
        stroke="#2a211a"
        strokeOpacity="0.2"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="beranda" className="hero">
      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="eyebrow">Kerajinan Tenun · Dibuat Tangan</span>
          <h1>
            Setiap helai
            <br />
            <em>menyimpan kisah</em>
          </h1>
          <p className="hero__desc">
            Tenun Cerita menghidupkan kembali tenun ikat dari para pengrajin
            di Flores Timur — dipintal dari benang katun lokal, diwarnai
            dengan pewarna alami tarum dan soga, satu helai demi satu helai.
          </p>
          <div className="hero__actions">
            <a href="#layanan" className="btn btn--primary">
              Lihat Koleksi
            </a>
            <a
              href="https://wa.me/6281200000000"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost"
            >
              Pesan via WhatsApp
            </a>
          </div>
          <div className="hero__meta">
            <div>
              <strong>48</strong>
              <span>Pengrajin Mitra</span>
            </div>
            <div>
              <strong>9 th</strong>
              <span>Berkarya</span>
            </div>
            <div>
              <strong>120+</strong>
              <span>Kota Tujuan Kirim</span>
            </div>
          </div>
        </div>

        <WovenVisual />
      </div>
    </section>
  );
}
