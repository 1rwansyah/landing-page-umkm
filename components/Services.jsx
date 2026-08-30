import { IconLoom, IconThread, IconHands, IconCrate } from "./icons";

const SERVICES = [
  {
    icon: IconLoom,
    title: "Koleksi Siap Pakai",
    desc: "Kain panjang, selendang, dan outer tenun ready stock, siap dikirim dalam 1-2 hari kerja.",
  },
  {
    icon: IconThread,
    title: "Pesanan Khusus",
    desc: "Pilih motif, ukuran, dan warna pewarta alami sesuai kebutuhan Anda — cocok untuk seragam komunitas.",
  },
  {
    icon: IconHands,
    title: "Kelas Menenun",
    desc: "Lokakarya menenun dan mewarna alami untuk sekolah, komunitas, atau acara perusahaan.",
  },
  {
    icon: IconCrate,
    title: "Kemitraan Reseller",
    desc: "Kerja sama grosir dengan harga khusus untuk toko, butik, dan galeri kriya di seluruh Indonesia.",
  },
];

export default function Services() {
  return (
    <section id="layanan" className="services">
      <div className="container">
        <div className="services__head">
          <span className="eyebrow">Layanan Kami</span>
          <h2>Ditenun sesuai kebutuhan Anda</h2>
        </div>

        <div className="services__grid">
          {SERVICES.map(({ icon: Icon, title, desc }) => (
            <div className="service-card" key={title}>
              <Icon className="service-card__icon" />
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
