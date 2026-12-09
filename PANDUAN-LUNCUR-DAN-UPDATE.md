# Panduan: Luncurkan Website AT-Solutions di GitHub Pages (gratis)

Isi folder ini siap diunggah apa adanya: `index.html` (halaman), folder `aset/` (gambar, font, slide), dan `.nojekyll` (file kosong, jangan dihapus).

## A. Meluncurkan (sekali saja, sekitar 15 menit)
1. Buat akun gratis di github.com (bila belum punya).
2. Klik tanda **+** di kanan atas > **New repository**. Nama: `at-solutions` (huruf kecil, tanpa spasi). Pilih **Public**. Centang **Add a README file**. Klik **Create repository**.
   (Paket gratis hanya bisa memakai GitHub Pages dari repositori Public. Artinya kode website bisa dilihat orang lain. Tidak ada data rahasia di dalamnya: nomor WhatsApp dan akun sosial media memang sudah tampil di website.)
3. Di halaman repositori: **Add file > Upload files**. Seret ISI folder `at-solutions-web` (index.html, folder aset, dan .nojekyll) ke kotak unggah. Tunggu selesai, lalu klik **Commit changes**.
   Bila folder `aset` tidak ikut terunggah saat diseret, unggah ulang foldernya, atau unggah file di dalamnya satu per satu.
4. Buka **Settings > Pages**. Pada **Build and deployment**, Source: **Deploy from a branch**. Branch: **main**, folder **/(root)**, klik **Save**.
5. Tunggu 1 sampai 3 menit. Alamat website muncul di halaman itu, bentuknya `https://NAMA-AKUN-ANDA.github.io/at-solutions/`.
6. Buka alamat itu di HP dan laptop. Cek: beranda, Info & Tips (klik satu artikel, geser carousel), E-Book, tombol Lynk.id dan WhatsApp, ikon sosial media, maskot Solu.

## B. Domain sendiri (opsional, ada biaya domain)
Alamat `.github.io` gratis selamanya. Bila ingin `www.namaanda.com`, beli domain di penyedia domain, lalu di GitHub: **Settings > Pages > Custom domain**, isi domainnya, ikuti petunjuk DNS yang tampil, dan centang **Enforce HTTPS** (gratis). Membeli domain adalah keputusan dan biaya Master.

## C. Memperbarui isi website setelah tayang
Semua isi yang sering berubah ada di satu bagian dekat akhir `index.html`, di bawah tulisan `ISI YANG BISA DIGANTI`.

Cara mengedit: buka repositori > klik `index.html` > ikon pensil (Edit) > ubah > **Commit changes**. Website ikut berubah dalam 1 sampai 3 menit (tekan Ctrl+F5 untuk melihat versi terbaru).

| Mau mengubah | Cari kata ini di index.html |
|---|---|
| Nomor WhatsApp | `NOMOR_WA` (format 62..., tanpa 0 dan tanpa spasi) |
| Link toko Lynk.id | `LYNK_URL` |
| Akun Instagram, Facebook, TikTok | `SOSMED` (ubah alamat `url`) |
| Daftar e-book (judul, deskripsi, sampul) | `PRODUK` |
| Pertanyaan umum (QA) | `FAQ` |
| Artikel Info & Tips | `ARTIKEL` |
| Kalimat sapaan maskot | `KATA` |
| Judul besar dan sub tagline beranda | `SIMPLE TECH` dan `Simple Care` |

### Menambah artikel baru
1. Siapkan 5 gambar slide, ukuran lebar sekitar 720 px, format JPG. Beri nama `kodeartikel-1.jpg` sampai `kodeartikel-5.jpg` (contoh: `router-1.jpg`).
2. Unggah gambar ke folder `aset` (Add file > Upload files di dalam folder aset).
3. Di `index.html`, salin satu blok artikel di `ARTIKEL`, ganti `id` (sama dengan kodeartikel), `kat`, `judul`, `ringkas`, dan `isi`.
4. Tambahkan kode itu di `SLIDE`, contoh: `router:5`.

### Mengganti sampul e-book
Unggah gambar baru ke folder `aset`, lalu ubah nama file pada `gambar:` di `PRODUK`. Sampul disarankan rasio 3:4.

## D. Bila terjadi kesalahan
- Halaman putih atau rusak setelah edit: biasanya ada tanda kutip atau koma yang terhapus. Di GitHub buka **History** pada `index.html`, pilih versi sebelumnya, lalu klik **Revert** atau salin isinya kembali. GitHub menyimpan setiap perubahan.
- Gambar tidak tampil: nama file di kode harus sama persis dengan file di folder `aset`, termasuk huruf besar dan kecil.
- Bila bingung, kirim perintah ke tim di Kantor AI Digital (Office); tim akan memperbarui dan memberi `index.html` baru untuk diunggah.

## E. Batas yang perlu diketahui
- GitHub Pages hanya menyajikan halaman statis (tanpa formulir yang tersimpan di server, tanpa login).
- Batas wajar dari GitHub: ukuran situs sekitar 1 GB dan lalu lintas sekitar 100 GB per bulan. Website ini sekitar 3 MB, jauh di bawah batas itu.
- Aturan dan batas bisa berubah; cek halaman resmi docs.github.com/pages bila ragu.
