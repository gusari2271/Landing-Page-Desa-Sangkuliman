Act as a Senior Frontend React Developer and UI/UX Designer.

Project "Desa Wisata Sangkuliman" (React + Vite + Tailwind CSS + lucide-react + react-router-dom) sudah berjalan setelah Update Tahap 1. Sekarang lakukan UPDATE TAHAP 2: tambahkan halaman Transportasi dan Homestay, ubah CTA WhatsApp menjadi form pertanyaan, dan lengkapi konten kuliner. Pertahankan desain dan alur yang sudah ada (Playfair Display + Plus Jakarta Sans, palet cream #FBF9F5 dan forest green #1B3B2B, aksen gold/terracotta, rounded-2xl/3xl, navbar glassmorphism, sistem content blocks pada halaman detail). Jangan merombak komponen yang tidak disebut di bawah.

1. Sumber rujukan (baca dulu sebelum mengubah apa pun)

Baca berurutan: (a) README.md project; (b) docs/PROMPT_UPDATE_1.md, yaitu spesifikasi Update Tahap 1 yang menjadi acuan gaya, struktur data, dan aturan konten; (c) src/data/villageData.js dan komponen yang ada; (d) PDF terlampir: Data_Desa_Sangkuliman.pdf, Transportasi.pdf, Homestay.pdf; (e) isi folder "Data Sangkuliman" (cek dengan perintah list direktori; bila pathnya berbeda, cari foldernya di project). Semua aturan di PROMPT_UPDATE_1.md tetap berlaku, kecuali yang diubah oleh prompt ini.

Aturan konten tetap ketat: gunakan hanya fakta dari PDF dan folder data. Jangan mengarang harga, jumlah, fasilitas, jam, atau kontak. Bila data belum ada, tampilkan placeholder jelas ("Segera hadir") dan beri komentar // TODO: ISI DATA. Rapikan ejaan sumber (mis. "Homesaty", "verry", "long bout") tanpa mengubah makna. Pertahankan istilah lokal.

2. Perubahan aturan harga (penting)

Di Update Tahap 1, semua harga dihapus. Sekarang pengelola desa sudah menyediakan data tarif resmi untuk transportasi dan homestay. Maka tarif BOLEH ditampilkan HANYA di halaman dan section Transportasi serta Homestay, memakai angka persis dari data di bawah. Halaman destinasi lain tetap tanpa harga. Beri catatan kecil di dekat tarif: "Tarif dapat berubah. Konfirmasi tarif terbaru melalui WhatsApp." Tetap jangan ada sistem booking, keranjang, atau pembayaran.

3. Struktur data baru di villageData.js

Tambahkan (jangan menimpa data lama):

1. `transportation`: objek berisi `boats` (perahu/gubang), `ferry`, `charterTrips` (paket susur), dan `notes`.
2. `homestays`: objek berisi `summary` (jumlah homestay, jumlah kamar, fasilitas umum), `pricing` (tarif), dan `list` (daftar 13 homestay, tiap item: slug, name, size, floors, rooms, photos: [], description: null).
3. `siteConfig.instagram`: gunakan handle "@pokdarwisbmt" yang tertera di infografis (instagram.com/pokdarwisbmt). Nomor WhatsApp dan sosial media lain tetap placeholder.

Semua tetap mudah diedit orang non-programmer, dengan komentar petunjuk berbahasa Indonesia.

4. Data transportasi (isi persis)

Perahu/gubang untuk susur danau, dengan lebar 80 cm:

1. Panjang 6 meter, muatan 4 orang.
2. Panjang 7 meter, muatan 6 orang.
3. Panjang 8 meter, muatan 8 orang.
   Tarif ketiga ukuran sama: dari Desa Liang Ulu ke objek wisata di danau Rp 35.000 per orang; dari Desa Wisata Sangkuliman ke danau Rp 25.000 per orang.

Kapal feri penyeberangan dari Desa Liang Ulu ke Desa Wisata Sangkuliman (pulang-pergi): kendaraan roda empat Rp 60.000 per mobil; kendaraan roda dua Rp 10.000 per motor.

Paket "Susuri Danau dan Sungai" (long boat, dari infografis di halaman 1 Transportasi.pdf):

1. Desa Kota Bangun Ulu ke Desa Sangkuliman: Rp 700.000
2. Desa Liang Ulu ke Desa Sangkuliman: Rp 600.000
3. Desa Sangkuliman ke Desa Semayang: Rp 1.200.000
4. Desa Sangkuliman ke Desa Melintang: Rp 1.200.000
5. Desa Sangkuliman ke Desa Muara Enggelam: Rp 1.900.000
6. Desa Sangkuliman ke Desa Muara Muntai: Rp 1.800.000
7. Desa Sangkuliman ke Muara Wis: Rp 1.500.000
8. Desa Sangkuliman ke Desa Jantur: Rp 2.500.000
9. Desa Sangkuliman ke Desa Tanjung Isuy: Rp 3.000.000
   Infografis menampilkan dua jenis kapal, "Muatan 16 orang" dan "Muatan 12 orang". Tidak jelas apakah tarif di atas berlaku untuk keduanya atau salah satu. Tampilkan tarif apa adanya dengan keterangan "tarif per perahu/trip" TIDAK boleh ditambahkan kecuali ada di data. Gunakan teks netral "Tarif paket susur (lihat infografis)" dan beri // TODO: KONFIRMASI apakah tarif per kapal dan beda untuk muatan 16/12 orang. Sertakan infografis aslinya (ekstrak dari PDF atau ambil dari folder data) sebagai gambar yang bisa diperbesar (lightbox).

Catatan: akses ke desa ada dua jalur (jalur air dan feri Liang Ulu), sudah ada di Update Tahap 1. Halaman transportasi harus menjelaskan keduanya dengan jelas.

5. Data homestay (isi persis)

Ringkasan: homestay adalah rumah warga yang siap menjadi tempat singgah pengunjung. Total 13 homestay dengan 22 kamar yang dapat digunakan. Setiap rumah memiliki 2 toilet.

Tarif:

1. Kamar per malam: Rp 100.000 sampai Rp 200.000 (satu kamar untuk 2 orang atau satu keluarga). Fasilitas: AC atau kipas angin, selimut, bantal, dan kasur.
2. Ruang tamu atau lesehan di luar kamar per malam: Rp 50.000 per orang. Fasilitas: bantal, hambal, dan kipas angin.
3. Makan dan minum: Rp 35.000 per orang.
4. Sarapan pagi (makan dan minum): Rp 20.000 per orang.

Daftar homestay (nama, ukuran rumah lebar x panjang, jumlah kamar):

1. Homestay Buah Belimbing Tunjuk (BMT): 5 x 12 m, dua lantai, 1 kamar
2. Homestay Buah Cermai: 7 x 16 m, 2 kamar
3. Homestay Buah Mangga Golek: 6 x 16 m, 2 kamar
4. Homestay Buah Kelengkeng: 8 x 16 m, 2 kamar
5. Homestay Buah Belimbing: 10 x 12 m, 2 kamar
6. Homestay Buah Langsat: 10 x 16 m, 2 kamar
7. Homestay Buah Mangga: 7 x 16 m, 2 kamar
8. Homestay Buah Kuini: 8 x 20 m, 1 kamar
9. Homestay Buah Kelapa: 7 x 20 m, 1 kamar
10. Homestay Buah Koyakan: 8 x 16 m, 2 kamar
11. Homestay Buah Rambutan: 7 x 16 m, 2 kamar
12. Homestay Buah Naga: 7 x 16 m, 2 kamar
13. Homestay Buah Sauwo: 8 x 16 m, 1 kamar
    Pola nama "Buah ..." adalah identitas khas homestay desa; pertahankan dan jadikan elemen visual (mis. ikon buah kecil atau aksen warna lembut) tanpa berlebihan.

14. Halaman dan komponen baru

15. Route `/transportasi`: halaman ringkas dengan urutan: hero kecil dan judul "Transportasi ke dan di Sangkuliman"; teks penjelasan dua jalur akses; kartu "Kapal Feri Penyeberangan Liang Ulu" (tarif roda dua dan roda empat); kartu perahu/gubang (3 ukuran, tampil sebagai tabel atau kartu dengan muatan dan tarif); tabel "Paket Susuri Danau dan Sungai" dan infografis asli; kartu "Tips" hanya dari data (waktu terbaik berkunjung; etika bising dekat pesut); CTA "Informasi Lebih Lanjut". Tidak perlu panjang. Foto dari folder data: kapal feri/penyeberangan, long boat, perahu/gubang, dan foto aktivitas perahu (periksa nama file di folder, contoh yang ada: "Kapal Verry Penyeberangan", "Kapal Verry", "Long Bout", "Perahu", "Perahu- Gubang", dan beberapa IMG*20240829*...). Tempatkan foto dengan blok zigzag atau carousel (bila lebih dari 3 foto) sesuai template Tahap 1.
16. Route `/homestay`: halaman pilihan homestay. Urutan: hero; teks pengantar (rumah warga, 13 homestay, 22 kamar, 2 toilet per rumah); kartu ringkasan tarif (4 jenis tarif di atas); grid 13 kartu homestay dengan filter/sort sederhana (jumlah kamar: semua, 1 kamar, 2 kamar) dan pencarian nama; kartu homestay menampilkan foto (placeholder elegan bila belum ada), nama, ukuran rumah, jumlah kamar, dan tombol "Lihat Detail". Pertama kali, pengunjung dapat membandingkan dan memilih.
17. Route `/homestay/:slug`: halaman detail memakai template DestinationDetail/content blocks yang sudah ada. Isi dari data yang tersedia saja: ukuran rumah, jumlah kamar, lantai, tarif umum, fasilitas umum, dan foto dari folder bila ada. Narasi yang belum ada diisi "Deskripsi segera hadir" dengan // TODO. Tombol WhatsApp memakai nama homestay sebagai konteks. Tambahkan juga kartu "Homestay lainnya".
18. Filter kategori: tambahkan "Transportasi" dan "Homestay" ke daftar kategori/filter di CuratedCategories, Pill Categories, dan SearchModal. Tambahkan menu "Homestay" dan "Transportasi" di Navbar (boleh digabung dalam dropdown "Layanan" agar navbar tidak penuh). Pada Beranda, ubah section Homestay yang ada menjadi pratinjau 3 homestay + tombol "Lihat Semua Homestay", dan tambahkan kartu kecil "Transportasi" menuju halaman transportasi.
19. Foto: baca isi folder "Data Sangkuliman" dan petakan otomatis ke destinasi, homestay, kuliner, dan transportasi berdasarkan nama file/subfolder. Salin foto yang dipakai ke `public/images/...` (struktur Tahap 1, tambah `transportasi/` dan `homestay/`), jangan hotlink ke path luar project. Jangan memakai foto stok yang menyesatkan. Beri alt text Indonesia deskriptif. Buat file `src/data/photoMap.md` atau komentar di villageData.js berisi daftar file mana dipakai di mana, dan daftar foto yang masih dibutuhkan. Bila nama file tidak jelas (mis. IMG*20240829*...), periksa visual fotonya dan petakan berdasarkan isi gambar, lalu catat asumsinya.

20. Form pertanyaan WhatsApp (menggantikan perilaku tombol WhatsApp)

Tujuan: semua tombol "Informasi Lebih Lanjut" kini membuka form singkat sebelum menuju WhatsApp. Ini BUKAN sistem booking; jangan menyebut "reservasi", "pesan", atau "booking". Gunakan istilah "Tanyakan/Rencanakan Kunjungan" dan beri teks: "Konfirmasi akhir dilakukan langsung oleh pengelola melalui WhatsApp."

Buat komponen `InquiryFormModal.jsx` (modal yang rapi dan responsif, tanpa form HTML tag bila tidak diperlukan; gunakan handler biasa) dan perbarui `WhatsAppButton.jsx` agar membuka modal ini. Konteks halaman (nama destinasi/homestay/transportasi) dikirim sebagai prop dan menjadi isian awal.

Field form (semua kecuali nama dan minat bersifat opsional):

1. Nama (wajib)
2. Asal kota/daerah
3. Tujuan/minat berkunjung (pilihan ganda: Melihat Pesut Mahakam, Susur Danau-Sungai-Luah, Sunset dan Foto, Budaya dan Tari Jepen, Kuliner dan Oleh-oleh, Menginap di Homestay, Edukasi Nelayan, Sepak Bola, Lainnya)
4. Perkiraan tanggal kunjungan
5. Jumlah orang (dewasa dan anak)
6. Lama menginap (jumlah malam, bila ingin menginap)
7. Kebutuhan layanan (pilihan ganda: Homestay, Transportasi perahu, Penyeberangan feri dengan kendaraan, Makan dan minum, Pemandu)
8. Pesan tambahan

Dua tombol aksi utama:

1. "Kirim via WhatsApp": validasi ringan (nama wajib), susun pesan terformat lalu buka `https://wa.me/{siteConfig.whatsapp}?text={encodeURIComponent(pesan)}`.
2. "Lewati dan Chat Langsung": langsung membuka WhatsApp tanpa isian form, hanya dengan pesan pembuka kontekstual yang singkat ("Halo, saya ingin mendapat informasi lebih lanjut tentang {konteks} di Desa Wisata Sangkuliman.").

Format pesan WhatsApp (hanya baris yang terisi yang dimasukkan):
Halo Pokdarwis BMT, saya ingin bertanya tentang kunjungan ke Desa Wisata Sangkuliman.
Nama: ...
Asal: ...
Topik/halaman: ...
Tujuan kunjungan: ...
Perkiraan tanggal: ...
Jumlah orang: ...
Lama menginap: ...
Kebutuhan: ...
Pesan: ...
Terima kasih.

Rincian UX: modal bisa ditutup dengan Esc dan klik di luar; fokus otomatis ke field pertama; label dan aria yang benar; pilihan ganda berupa chip yang bisa dipilih; bila nomor WA masih placeholder "62XXXXXXXXXXX", tampilkan peringatan kecil di mode development saja. Tanpa backend dan tanpa penyimpanan data apa pun; tidak ada data yang dikirim kecuali melalui link WhatsApp yang dibuka pengguna.

8. Kuliner: lengkapi deskripsi yang kosong

Untuk item kuliner yang belum punya deskripsi di data desa (Kue Kikicak, Kalalapon, Kue Sampret Mak Jaleha, Baulu, Ruti Balok, Kacang Sembunyi, Cincin, Kerupuk Ikan, Buah Nyiur, Madu Lebah Kelulut Saguntur, Iwak Basumap, Kopi BMT), cari informasi umum di internet dan tulis deskripsi singkat (2-3 kalimat) tentang apa makanan itu, bahan umum, dan ciri rasanya. Aturan:

1. Gunakan hanya sumber yang masuk akal (artikel kuliner/budaya, situs resmi), dan tulis deskripsi dengan kata-kata sendiri, jangan menyalin teks.
2. Tulis sebagai deskripsi umum jenis makanan, JANGAN mengklaim resep, bahan, atau sejarah khusus Sangkuliman bila tidak ada di data desa. Beri label kecil "Deskripsi umum" pada kartu agar jelas ini bukan klaim khas desa.
3. Bila nama makanan tidak jelas atau tidak ditemukan sumber yang dapat dipercaya, jangan mengarang: tetap tampilkan "Deskripsi segera hadir".
4. Simpan sumbernya sebagai komentar di villageData.js (`// sumber: ...`) dan tambahkan // TODO: verifikasi dengan tim desa.
5. Bila ada foto di folder data untuk makanan tersebut, pakai; bila tidak, gunakan placeholder.

6. Penyesuaian komponen lain

7. Chatbot bawaan (ChatbotWidget.jsx): tambahkan jawaban tentang homestay (jumlah, kamar, tarif) dan transportasi (tarif perahu, feri, paket susur) bersumber dari data baru. Untuk pertanyaan ketersediaan kamar atau jadwal, tetap arahkan ke WhatsApp. Ganti aturan lama "tidak menyebut harga" menjadi "boleh menyebut tarif yang ada di data, dengan catatan tarif dapat berubah".
8. Link Hub: pastikan tombol WhatsApp memakai form baru dan tambahkan tautan Instagram @pokdarwisbmt.
9. Footer dan Partners: tidak berubah selain tautan ke halaman baru.
10. README.md: tambahkan cara menambah homestay baru, cara mengubah tarif, cara menaruh foto di folder data dan public/images, dan cara mengubah isi form pertanyaan.

11. Kualitas dan output

12. Fully responsive (375px, 768px, 1280px); gambar lazy-load; aksesibel.
13. Jalankan `npm run build` sampai bersih. Pastikan tidak ada sisa referensi ke ReservationModal, SpotDetailModal, atau kata "booking". Harga hanya muncul di halaman/section Transportasi dan Homestay (dan jawaban chatbot yang bersumber dari sana).
14. Setelah selesai, berikan ringkasan: file yang diubah, dihapus, dan ditambah; daftar TODO data yang kosong; daftar pemetaan foto beserta asumsinya; dan daftar hal yang perlu dikonfirmasi ke tim desa.
