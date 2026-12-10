# Warkop.Rafa — Portfolio

Website portfolio statis (tanpa build, tanpa npm) untuk Rafa Farassy Syandana Andimi.

## Isi folder
- `index.html` — 5 section: Beranda, Tentang, Skill, **Project & Karya**, Kontak
- `style.css` — tema warkop (hijau / putih / merah), animasi CSS, responsive
- `script.js` — sakelar bahasa, typing, progress bar, parallax, reveal, tilt 3D, WA/Gmail, cek audio
- `assets/audio/` — **musikmu di sini**, sudah dikelompokkan per folder: `Film/`, `Larimasi/`, `Orchestra/`
- `.htaccess` — MIME type audio (mp3/flac/ogg) untuk cPanel/Apache

## Upload ke cPanel (tinggal drag & drop)
1. Login cPanel → **File Manager**.
2. Masuk ke `public_html`.
3. Upload file `index.html`, `style.css`, `script.js` **dan folder `assets/`** ke dalamnya.
4. Buka `https://namadomain.com/` — selesai.

Alternatif: zip semua isi folder ini, upload, lalu **Extract** di `public_html`.

> Semua path relatif, tidak butuh Node/PHP/database.
> Pastikan `assets/audio/` ikut ter-upload kalau mau musiknya bisa diputar.

## Musik (sudah otomatis masuk)
Lagu dibaca dari folder `assets/audio/` lewat array `musicTracks` di `script.js` (bagian **8b**).

- Tampil sebagai daftar per koleksi: **Film**, **Larimasi**, **Orchestra**.
- Klik satu lagu → muncul **popup pemutar musik** (judul, deskripsi, player).
- Ganti judul/deskripsi: isi `title` dan `desc` di `musicTracks`. Kosongkan `title` → otomatis pakai nama file.
- Tambah lagu: taruh file di foldernya, lalu tambah satu baris di `musicTracks`.
- Hapus lagu: hapus barisnya dari `musicTracks`.
- FLAC didukung Edge/Chrome/Firefox; Safari/iOS lama belum tentu. FLAC besar → pakai 16-bit/44.1 kHz, atau MP3 192–320 kbps.
- `.htaccess` sudah berisi MIME `audio/flac` supaya FLAC diputar, bukan ter-download.
- Panduan lengkap ada di `assets/audio/PETUNJUK.txt`.

## WA & Gmail lewat JS (tanpa backend)
Di `script.js`, bagian **4b**, ubah:
```js
const myEmail = "rafa@example.com";
const myWaNumber = "6281234567890"; // format 62..., tanpa + dan tanpa 0 depan
```
JS akan otomatis membuat:
- `https://wa.me/628...?text=...` (pesan otomatis, beda teks untuk ID/EN)
- `https://mail.google.com/mail/?view=cm&fs=1&to=...&su=...&body=...` ( Gmail sudah terisi alamat, subjek, isi)
- `mailto:`, Instagram, GitHub, dan channel musik

Tombol **WA mengambang** di kanan bawah juga memakai link yang sama.
Catatan: link hanya **membuka** WhatsApp/Gmail dengan pesan siap kirim — pengguna tetap yang menekan *Send*. Tidak bisa mengirim otomatis tanpa izin (dan itu memang tidak disarankan).

## Bahasa
Tombol **ID / EN** di navbar mengganti seluruh teks, termasuk judul halaman dan pesan WA/Gmail. Pilihan tersimpan di `localStorage`. Default: Bahasa Indonesia.

## Animasi (JS)
Typing hero · progress bar · parallax · reveal stagger (arah kiri/kanan/zoom) · bar skill terisi · tilt 3D kartu · tombol WA & back-to-top · popup pemutar musik.

**Animasi tambahan:**
- **Preloader** "Menyeduh kopi..." dengan cangkir memantul & loading bar saat halaman dibuka
- **Partikel terbang** (☕ 🎵 💻 ⚡) di hero
- **Marquee** teks berjalan di antara hero dan tentang (pause saat di-hover)
- **Confetti** warna hijau/putih/merah saat menutup popup selamat datang & saat logo diklik
- **Ripple** saat tombol/nav diklik
- **Shimmer** pada nama di hero dan tombol utama
- **Intro stagger** setelah preloader, nomor section memantul, kilau menyapu kartu

**Popup / modal:**
- Popup *Selamat Datang* muncul sekali saat pertama berkunjung (animasi cangkir + scale-in). Bisa dipanggil lagi dengan menghapus `warkop-welcomed` di localStorage browser.
- Tombol **Lihat Detail** di tiap kartu project membuka popup detail (animate masuk + isi bertahap).
- Tombol **▶ lagu** di kartu Ruang Musik membuka **popup pemutar musik** (audio berhenti otomatis saat popup ditutup).
- **Toast** kecil muncul dari bawah saat klik WA / Gmail / link.
- Popup bisa ditutup lewat tombol ×, klik area gelap, atau tombol **Esc**.

Semua animasi mati otomatis kalau OS pakai *reduced motion*.

## Kalau animasi tidak muncul
1. **Refresh paksa**: tekan `Ctrl + F5` (Windows) di Edge/Chrome. File CSS & JS sudah diberi versi (`?v=5`) supaya tidak kena cache lama.
2. **Cek setelan Windows**: Settings → Accessibility → Visual effects → **Animation effects** harus ON.
   Edge ikut setelan ini. Kalau mati, website mendeteksi *reduced motion*.
3. Kalau terdeteksi *reduced motion*, akan muncul tombol **"🎬 Nyalakan animasi"** di kiri bawah. Klik tombol itu untuk memaksa animasi hidup (tersimpan di localStorage).
4. **Popup selamat datang** cuma muncul sekali. Untuk melihat lagi, jalankan di Console:
   ```js
   localStorage.removeItem("warkop-welcomed"); location.reload();
   ```
5. Untuk mengembalikan animasi ke setelan OS, hapus preferensi manual:
   ```js
   localStorage.removeItem("warkop-anim"); location.reload();
   ```
