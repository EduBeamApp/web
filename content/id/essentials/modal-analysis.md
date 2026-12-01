---
description: "Frekuensi alami dan bentuk mode di EduBeam: beralih ke analisis modal, letakkan massa titik dan massa di sepanjang elemen, lalu baca mode, frekuensi, dan periodenya."
source: site
---

# Analisis modal

Struktur yang didorong lalu dilepaskan bergetar dengan caranya sendiri: pada **frekuensi alami** tertentu, masing-masing dengan **bentuk mode**-nya sendiri. Analisis modal mencarinya. Analisis ini memakai model yang sama dengan analisis statis, yaitu joint, elemen, tumpuan, dan sendinya, tetapi sebagai pengganti beban ia memerlukan **massa**: yang bergetar adalah yang bermassa.

::model-figure{caption="Massa 500 kg pada kantilever 3 m: mode pertamanya, f = 9,939 Hz"}
---
nodes: { A: [0, 0], B: [3, 0] }
supports: { A: fixed }
members: [[A, B]]
loads:
  - { node: B, mass: 500 }
mode: 1
show: [nodeLabels, dimensions]
---
::

## Beralih ke Modal {#switch}

Pemilih di kanan atas tampilan, di sebelah tombol sesuaikan, pusatkan, dan ⚙, beralih antara **Statik linear** dan **Modal**. Tidak ada yang berubah pada model: gaya tetap berada di analisis statis dan massa di analisis modal, dan setiap analisis hanya menampilkan miliknya sendiri. Beralihlah bolak-balik sesering yang Anda mau.

[Tautan berbagi](/id/essentials/import-export) yang dibuat dalam Modal terbuka dalam Modal. Tautan itu berakhir dengan `&analysis=modal`; tautan tanpa bagian itu, termasuk semua tautan yang dibuat sebelum analisis modal ada, terbuka dalam Statik linear.

## Massa {#masses}

| Massa | Satuan | Bekerja pada |
| --- | --- | --- |
| **Massa nodal** | kg | joint: massa titik, misalnya mesin atau massa lantai yang dipusatkan di joint |
| **Massa elemen** | kg/m | seluruh elemen: massa yang tersebar merata di sepanjangnya, misalnya massa batang itu sendiri atau lantai yang dipikulnya |

Ada tiga cara meletakkannya, semuanya dalam Modal:

- **alat beban** di bilah alat sebelah kiri, yang dalam Modal menampilkan ikon pemberat: menu lipatnya menawarkan **Massa nodal** dan **Massa elemen**. Ketik nilainya, lalu klik joint atau elemen tempat massa itu diletakkan;
- klik atau klik kanan joint atau elemen, atau ketuk, → **Tambah massa nodal** atau **Tambah massa elemen**;
- tombol **+** di baris joint atau elemen pada tab *Joint* dan *Elemen*.

Dalam Modal, tab *Beban* mencantumkan massa. Ubah joint atau elemen sebuah massa dan nilainya langsung di tabel, seperti pada beban statis; ikon tempat sampah menghapusnya. Massa digambar dengan warna oranye, masing-masing dengan nilainya. Sakelar **Massa** di opsi tampilan menyembunyikannya.

### Arti sebuah massa {#what-a-mass-means}

Massa adalah inersia, bukan beban. Massa tidak memiliki arah: massa nodal menahan percepatan dalam arah x dan z secara sama, dan tidak ada gravitasi yang perlu diatur atau arah ke bawah yang perlu ditunjukkan. Massa negatif atau nol tidak diterima.

Tidak ada yang berasal dari material. Massa jenis material tidak dipakai, sehingga batang tidak memiliki massa sendiri sampai Anda memberikannya. Untuk profil baja IPE 200, massanya $\rho A = 7850 \cdot 28{,}48 \cdot 10^{-4} = 22{,}4$ kg/m sebagai massa elemen. Lantai seberat 40 kN yang dipikul portal adalah massa $40\,000 / 9{,}81 = 4077$ kg, di mana pun Anda meletakkannya.

Massa titik tidak memiliki inersia rotasi: massa itu bergerak bersama joint-nya, tetapi tidak menahan rotasi joint tersebut.

## Membaca mode {#modes}

Begitu ada massa di tempat struktur dapat bergerak, gambar menampilkan bentuk mode pertama, dan **bilah mode** di bawahnya menunjukkan mode yang mana dan seberapa cepat ia bergetar:

![Portal geser dua lantai dalam Modal: massa, bentuk mode pertama, dan bilah mode](/screenshots/id/modal-frame.webp)

| Di bilah mode | Arti |
| --- | --- |
| ‹ **Mode 1 dari 8** › | mode yang ditampilkan, dari yang terendah; panah berpindah antarmode |
| *f* [Hz] | frekuensi alami: jumlah getaran per detik |
| *T* [s] | periode, waktu satu getaran: $T = 1/f$ |
| *ω* [rad/s] | frekuensi sudut, $\omega = 2\pi f$, yang dipakai dalam persamaan |
| ▶ | menggetarkan bentuk mode bolak-balik; awalnya diam |

Bentuk mode **tidak memiliki besaran sendiri**: ia menunjukkan bagaimana bagian-bagian struktur bergerak relatif satu sama lain, bukan seberapa jauh. EduBeam menggambar setiap mode dengan ukuran yang sama dan tidak menuliskan perpindahan apa pun padanya. Sakelar **Bentuk mode** di opsi tampilan menyembunyikannya. N, V, M, dan reaksi termasuk analisis statis dan tidak digambar dalam Modal.

Tab *Hasil* memiliki dua tabel, seperti pada analisis statis:

- **Mode** mencantumkan setiap mode dengan *f*, *T*, dan *ω*-nya. Klik sebuah baris untuk menampilkan mode itu di gambar.
- **Hasil joint** memberikan mode yang sedang ditampilkan di setiap joint: $D_x$, $D_z$, dan $R_y$, diskalakan sehingga perpindahan terbesar bernilai 1. Rotasi diskalakan dengan faktor yang sama. Hanya perbandingan antarangka yang bermakna.

![Tab Hasil dalam Modal: tabel Mode, satu baris per mode](/screenshots/id/modal-results.webp)

Ada satu mode untuk setiap arah yang dapat ditempuh sebuah massa. Massa nodal pada joint bebas bergerak dalam x dan z, sehingga menghasilkan dua mode; portal di atas memiliki empat massa dan karena itu delapan mode. Hanya mode-mode terendah yang menarik untuk gedung atau jembatan: di sini dua mode pada 6 dan 16 Hz, saat lantai bergoyang ke samping. Mode lainnya, pada ratusan Hz atau lebih, meregangkan kolom dan lantai searah sumbunya.

### Periksa secara manual {#check-by-hand}

Kantilever di bagian atas halaman ini memiliki satu massa di ujungnya. Dalam arah tegak lurus balok, ia adalah massa pada pegas dengan kekakuan $k = 3EI/L^3$, yaitu gaya yang melenturkan ujungnya sejauh satu meter. Dengan baja contoh $EI = 17\,548$ kNm², $L = 3$ m, dan $m = 500$ kg:

$$
\omega^2 = \frac{k}{m} = \frac{3EI}{mL^3} = \frac{3 \cdot 17\,548\,000}{500 \cdot 3^3} = 3899\ \text{s}^{-2},
$$

sehingga $\omega = 62{,}45$ rad/s, $f = \omega/2\pi = 9{,}939$ Hz, dan $T = 0{,}1006$ s: angka mode 1 di bilah mode. Mode 2, pada 1883 Hz, adalah massa yang sama yang bergerak searah balok, melawan kekakuan aksialnya $EA/L$. Halaman [Contoh](/id/examples/#exercise-mass-on-a-cantilever) memuat model ini dan dua model lain untuk diperiksa secara manual.

## Tips {#tips}

### Bagi batang untuk mode yang lebih tinggi {#divide-members}

Massa titik pada batang yang tidak bermassa sendiri bersifat eksak: batang itu hanya berperan sebagai pegas. Massa **di sepanjang** elemen tidak eksak. Setiap elemen diberi matriks massa konsisten, yang sangat baik untuk mode terendah tetapi makin kurang akurat untuk mode yang lebih tinggi, yang gelombangnya lebih pendek daripada elemennya. Bagi batang menjadi beberapa elemen untuk menggambarkannya. Balok sederhana 6 m dengan 50 kg/m, dari baja contoh:

| Elemen | Mode 1 | Mode 2 | Mode 3 |
| --- | --- | --- | --- |
| 1 | 28,69 Hz | 131,5 Hz | |
| 2 | 25,95 Hz | 114,8 Hz | 288,5 Hz |
| 3 | 25,87 Hz | 104,6 Hz | 258,2 Hz |
| 6 | 25,85 Hz | 103,5 Hz | 233,6 Hz |
| eksak, $\frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{\frac{EI}{\mu}}$ | 25,85 Hz | 103,4 Hz | 232,6 Hz |

Aturan praktisnya: dua atau tiga elemen untuk setiap setengah gelombang dari mode tertinggi yang Anda perlukan. Untuk membagi elemen, klik elemen → **Bagi dua di tengah**: kedua bagiannya mempertahankan massa elemennya.

### Bagian tanpa massa mengikuti massa {#massless-parts}

Joint atau elemen tanpa massa tidak menjadi masalah: ia tidak memiliki inersia sendiri, sehingga setiap saat ia menempati posisi yang dipaksakan oleh massa. EduBeam mengondensasikannya keluar dari persoalan. Anda hanya memerlukan massa di tempat struktur memang memilikinya; portal yang seluruh massanya dipikul lantai tidak memerlukan massa pada kolomnya.

### Tumpuan, sendi, dan joint yang ditahan {#supports-and-hinges}

Tumpuan dan sendi bekerja seperti pada analisis statis. Gaya, perpindahan yang ditetapkan, dan beban suhu tidak berperan: analisis modal adalah getaran bebas.

Joint yang ditahan dalam arah x **dan** z tidak dapat bergerak, sehingga massa nodal di sana tidak akan pernah bergetar. Alat beban tidak menawarkannya.

### Mekanisme {#mechanisms}

Struktur yang dapat bergerak tanpa melentur, misalnya balok di atas dua rol, tidak memiliki kekakuan yang mengembalikannya. EduBeam melaporkannya persis seperti pada analisis statis dan tidak menampilkan mode sampai Anda menambahkan tumpuan yang kurang atau menghapus sendi yang memungkinkan gerakan itu.

## Laporan dan ekspor {#report-and-export}

Dalam Modal, [laporan](/id/essentials/results#results-in-a-report) menampilkan model beserta massanya, lalu setiap mode, paling banyak enam, dengan *f* dan *T* di judulnya. [Ekspor gambar](/id/essentials/import-export) menggambar massa dan mode yang tampil di layar.

## Yang tidak tersedia {#what-is-not-available}

::div{.limits}
- **Hanya getaran bebas tanpa redaman.** Tidak ada redaman, tidak ada respons terhadap beban yang berubah terhadap waktu, dan tidak ada spektrum respons.
- **Tanpa massa dari material.** Tambahkan massa batang itu sendiri sebagai massa elemen, $\rho A$.
- **Tanpa inersia rotasi** pada massa titik.
- **Tanpa pengaruh gaya aksial** pada frekuensi: kolom yang tertekan bergetar seolah-olah tanpa beban.
::
