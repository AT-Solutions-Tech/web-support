/* ===== DAFTAR PRODUK E-BOOK AT-Solutions =====
   Cara ubah sendiri di GitHub:
   1) Buka berkas ini di repositori, klik ikon pensil (Edit).
   2) Ubah tulisan di antara tanda kutip " ". Jangan hapus tanda kutip, koma, kurung { } dan [ ].
   3) Klik "Commit changes". Website ikut berubah dalam 1-2 menit.
   Atau pakai halaman kelola-produk.html: isi formulirnya, salin hasilnya, tempel ke berkas ini.
   Keterangan kolom:
   judul    = nama produk          isi    = deskripsi singkat
   link     = tautan checkout Lynk.id (kosongkan "" bila belum ada: tombol jadi "segera hadir")
   gambar   = berkas sampul di folder aset
   lencana  = label kecil di atas judul (boleh "")
   harga    = ["harga normal", "harga promo", "keterangan"]  (hapus baris harga bila tidak ada promo)
   sorot    = true untuk kartu besar paling atas */
window.PRODUK_DATA = [
  {
    judul: "Landing Page Sales Pertamamu: Tayang dalam Sehari",
    isi: "Panduan pemula 34 halaman, langkah demi langkah dari nol sampai halaman penjualanmu tayang di GitHub Pages. Tanpa coding, tanpa hosting berbayar.",
    link: "https://lynk.id/at.solution/nzx7w4dlwklq/checkout",
    gambar: "aset/sampul-landing-sales.jpg",
    alt: "Sampul e-book Landing Page Sales Pertamamu: Tayang dalam Sehari",
    lencana: "TERBARU · BUKU 3",
    sorot: true,
    harga: ["Rp89.000", "Rp59.000", "harga promo sampai 31 Desember 2026"]
  },
  {
    judul: "Rakit Tim Agen AI: Edisi Lengkap",
    isi: "Panduan membangun tim agen AI untuk pekerjaan sehari-hari, lengkap dengan Kartu Peran siap salin.",
    link: "https://lynk.id/at.solution/jgyxomgvxw2y/checkout",
    gambar: "aset/sampul-rakit.jpg",
    alt: "Sampul e-book Rakit Tim Agen AI: Edisi Lengkap"
  },
  {
    judul: "Bangun Kantor Agen AI Anda Sendiri",
    isi: "39 halaman: satu halaman tempat memberi perintah, dengan tim agen AI yang bekerja terjadwal dan melapor sendiri. Tanpa perlu coding.",
    link: "https://lynk.id/at.solution/1x0k98e3q13z/checkout",
    gambar: "aset/sampul-kantor.jpg",
    alt: "Sampul e-book Bangun Kantor Agen AI Anda Sendiri"
  },
  {
    judul: "Main Koding Yuk! (5 buku)",
    isi: "Seri e-book bergambar untuk anak 7–11 tahun: 55 game tanpa layar untuk belajar logika dan berpikir komputasional.",
    link: "https://lynk.id/at.solution/lnm5xxrw9j95/checkout",
    gambar: "",
    alt: "Lima sampul seri Main Koding Yuk",
    lebar: true,
    seri: ["aset/sampul-koding1.jpg","aset/sampul-koding2.jpg","aset/sampul-koding3.jpg","aset/sampul-koding4.jpg","aset/sampul-koding5.jpg"]
  }
];
