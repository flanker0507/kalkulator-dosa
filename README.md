# Kalkulator Sederhana (HTML, CSS, JavaScript)

Aplikasi kalkulator web sederhana untuk operasi aritmatika dasar dengan tampilan tombol seperti kalkulator fisik.

## Fitur

- Operasi dasar: penjumlahan (`+`), pengurangan (`-`), perkalian (`*`), pembagian (`/`)
- Input angka `0-9` dan desimal (`.`)
- Tombol `C` untuk reset seluruh state
- Tombol `<` untuk hapus 1 karakter (backspace)
- Tombol `=` untuk menghitung hasil
- Mendukung perhitungan berantai (misalnya `2 + 3 + 4`)
- Penanganan error sederhana (menampilkan `Error` jika ekspresi tidak valid)

## Teknologi

- `HTML5`
- `CSS3`
- `Vanilla JavaScript` (tanpa library/framework)

## Struktur Proyek

```text
.
├── index.html   # Struktur halaman kalkulator
├── style.css    # Styling tampilan kalkulator
├── script.js    # Logika tombol dan perhitungan
└── README.md
```

## Cara Menjalankan

1. Clone atau download repository ini.
2. Buka file `index.html` langsung di browser.

Atau gunakan ekstensi seperti Live Server di VS Code agar perubahan otomatis terlihat saat development.

## Cara Penggunaan

1. Klik tombol angka untuk memasukkan bilangan.
2. Pilih operator (`+`, `-`, `*`, `/`).
3. Masukkan bilangan berikutnya.
4. Tekan `=` untuk melihat hasil.
5. Gunakan `C` untuk menghapus semua input, atau `<` untuk menghapus satu karakter terakhir.

## Catatan

- Logika perhitungan saat ini menggunakan `eval()` di `script.js`.
- Untuk proyek production, disarankan mengganti `eval()` dengan parser/validator ekspresi yang lebih aman.

## Rencana Pengembangan (Opsional)

- Tambah dukungan keyboard input
- Tambah fitur riwayat perhitungan
- Validasi pembagian dengan nol yang lebih jelas
- Peningkatan aksesibilitas (misalnya `aria-label` pada tombol)

