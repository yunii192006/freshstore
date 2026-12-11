# FreshStore - Website Toko Online Buah dan Sayuran

FreshStore adalah proyek website toko online statis untuk tugas kuliah. Website dibuat menggunakan HTML, CSS, dan JavaScript murni.

## Fitur
- Beranda dan informasi toko
- Katalog buah dan sayuran
- Pencarian produk dan filter kategori
- Keranjang belanja (tambah, kurangi, hapus)
- Penyimpanan keranjang dengan LocalStorage
- Form checkout simulasi
- Penyimpanan riwayat pesanan di LocalStorage
- Desain responsif untuk HP dan laptop

## Cara menjalankan
1. Ekstrak folder proyek.
2. Buka folder `FreshStore` di Visual Studio Code.
3. Buka `index.html` di browser, atau jalankan dengan ekstensi Live Server.

Tidak membutuhkan `npm install` atau backend.

## Hosting GitHub Pages
1. Login ke https://github.com
2. Klik tombol **New repository**.
3. Isi nama repository, misalnya `freshstore`.
4. Pilih **Public**, lalu klik **Create repository**.
5. Upload seluruh isi folder proyek (index.html, style.css, script.js, README.md). Pastikan `index.html` berada di root repository, bukan di dalam folder lain.
6. Buka repository, pilih **Settings**.
7. Pada menu kiri pilih **Pages**.
8. Di bagian **Build and deployment**, pilih **Deploy from a branch**.
9. Pada Branch pilih **main**, folder pilih **/(root)**, lalu klik **Save**.
10. Tunggu proses publikasi selesai. Refresh halaman Settings > Pages sampai alamat website muncul.

Alamat website biasanya:
`https://USERNAME.github.io/freshstore/`

Ganti `USERNAME` dengan username GitHub milikmu. Jika nama repository berbeda, sesuaikan bagian akhirnya.

## Memperbarui website
Jika ada perubahan kode, unggah kembali file yang diperbarui ke repository. GitHub Pages akan menerbitkan ulang website secara otomatis setelah proses deployment selesai.

## Catatan
- Checkout hanya simulasi. Tidak ada pembayaran sungguhan.
- Keranjang dan riwayat pesanan disimpan di browser masing-masing melalui LocalStorage.
- Data LocalStorage tidak otomatis tersinkron antarperangkat.
- Foto produk dan font menggunakan layanan eksternal, sehingga memerlukan koneksi internet.
