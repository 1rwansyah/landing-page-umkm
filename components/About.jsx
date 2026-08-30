function AboutVisual() {
  return (
    <svg
      viewBox="0 0 400 500"
      className="about__visual"
      role="img"
      aria-label="Ilustrasi pola anyaman kotak-kotak khas tenun"
      style={{ width: "100%", height: "100%" }}
    >
      <rect width="400" height="500" fill="#7a4a2b" />
      {Array.from({ length: 10 }).map((_, row) =>
        Array.from({ length: 8 }).map((_, col) => {
          const isDark = (row + col) % 2 === 0;
          return (
            <rect
              key={`${row}-${col}`}
              x={col * 50}
              y={row * 50}
              width="50"
              height="50"
              fill={isDark ? "#29344a" : "#c79a3d"}
              opacity={isDark ? 0.55 : 0.85}
            />
          );
        })
      )}
      <g opacity="0.9">
        {Array.from({ length: 10 }).map((_, i) => (
          <line
            key={i}
            x1="0"
            y1={i * 50}
            x2="400"
            y2={i * 50}
            stroke="#ede4d3"
            strokeWidth="1"
            opacity="0.25"
          />
        ))}
      </g>
    </svg>
  );
}

export default function About() {
  return (
    <section id="tentang" className="about">
      <div className="container about__inner">
        <div className="about__visual">
          <AboutVisual />
        </div>

        <div>
          <span className="eyebrow">Tentang Kami</span>
          <h2>Dari rumah tenun ke seluruh Nusantara</h2>
          <div className="about__body">
            <p>
              Berawal dari satu alat tenun bukan mesin (ATBM) di rumah Ibu
              Wilhelmina di Larantuka, Tenun Cerita kini menjadi wadah bagi
              48 pengrajin perempuan untuk terus menenun sambil menjaga
              motif-motif leluhur tetap hidup.
            </p>
            <p>
              Kami memegang teguh proses lama: memintal benang katun,
              mengikat pola sebelum diwarnai, lalu mencelup dengan pewarna
              alami dari tarum, kulit kayu soga, dan kunyit — proses yang
              bisa memakan waktu berminggu-minggu untuk satu lembar kain.
            </p>
          </div>

          <div className="stat-row">
            <div>
              <strong>48</strong>
              <span>Pengrajin Mitra</span>
            </div>
            <div>
              <strong>9 Th</strong>
              <span>Berkarya Sejak 2016</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>Pewarna Alami</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
