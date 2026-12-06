# Portofolio Laili Rodhiatul Husna

Website portofolio satu halaman dengan HTML, CSS, JavaScript, dan Bootstrap 5.

## Cara menjalankan

1. Ekstrak file ZIP terlebih dahulu (jangan dibuka langsung dari dalam ZIP).
2. Buka folder `portofolio-laili`.
3. Klik dua kali `index.html`. Website terbuka di browser.

Tidak perlu instalasi apa pun. Bootstrap dan font sudah disertakan, jadi tampilan tetap jalan tanpa internet. Internet hanya diperlukan untuk membuka WhatsApp dan Instagram.

Jika memakai VS Code, Anda juga bisa memakai ekstensi **Live Server**.

## Struktur folder

```
portofolio-laili/
├── index.html          isi website
├── css/style.css       warna dan tampilan
├── js/script.js        menu, tombol ke atas, validasi formulir
├── assets/
│   ├── images/         foto profil
│   ├── fonts/          font Plus Jakarta Sans
│   └── vendor/         Bootstrap 5
└── README.md
```

## Mengganti foto profil

Simpan foto Anda dengan nama `profile.jpg`, lalu timpa file `assets/images/profile.jpg`.
Disarankan foto tegak rasio 4:5 (misalnya 800 x 1000 piksel).

## Mengubah deskripsi proyek

Buka `index.html`, cari `Deskripsi proyek: silakan edit`, lalu ubah teks di bawahnya.
Deskripsi bawaan hanya disusun dari nama dan kategori proyek, jadi lengkapi sesuai proyek asli.

## Mengganti kontak dan warna

- Kontak tampil: edit bagian `CONTACT` di `index.html`.
- Tujuan formulir: edit `EMAIL_TUJUAN` dan `NOMOR_WHATSAPP` di `js/script.js`, serta tautan `sendEmail` dan `sendWhatsapp` di `index.html`.
- Warna: edit variabel di bagian `:root` pada `css/style.css`.

## Tentang formulir kontak

Formulir **tidak mengirim pesan secara otomatis** karena website ini belum memakai backend.
Setelah isian valid, pengunjung memilih membuka aplikasi email atau WhatsApp dengan pesan yang sudah terisi, lalu menekan kirim sendiri.
Tombol email hanya bekerja jika perangkat pengunjung memiliki aplikasi email yang sudah diatur.

## Catatan sebelum dipublikasikan

Nomor WhatsApp dan email akan bisa dilihat siapa saja yang membuka website.
