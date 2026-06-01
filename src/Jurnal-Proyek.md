# Jurnal Vibecoding & Rekayasa Perangkat Lunak

**Nama:** [Azzam]

**Kelas:** [Kelas 11]

**Nama Proyek:** Aplikasi Card

---

## 🧠 1. Definisi Stack & Arsitektur

*Jelaskan perencanaan tingkat tinggi (high-level planning) dari aplikasimu sebelum mulai menulis kode. Seorang arsitek perangkat lunak harus tahu alat apa yang dipakai dan di mana meletakkannya.*

- **Lingkungan Pengembangan:** ReactJS dengan Vite
- **Routing:** Tidak menggunakan routing (single-page sederhana)
- **Styling:** CSS Modules
- **Manajemen State:** `useState` untuk pencarian; data siswa statis di `src/data.js`
- **AI Code Editor / LLM Assistant:** ChatGPT

**Alasan Pemisahan Komponen:**
Saya memisahkan `StudentCard` ke dalam komponen tersendiri agar logika tampilan kartu siswa terisolasi dari logika pencarian dan tata letak utama. Struktur folder `src/components` hanya berisi `StudentCard.jsx` karena aplikasinya sederhana tapi tetap memisahkan presentasi card dan data. Komponen utama `App.jsx` menangani state dan filtering, sementara `StudentCard` fokus pada rendering detail siswa.

> Struktur folder `src/components`:
> - `StudentCard.jsx`

---

## 🗂️ 2. Strategi Prompting

*Vibecoding membutuhkan kemampuan komunikasi yang jelas dengan AI. Tuliskan 1 atau 2 prompt andalan yang kamu gunakan untuk membangun fitur kompleks (misalnya saat menyambungkan LocalStorage dengan form contact).* 

**Prompt 1 (Fokus pada Logika / State):**

> "Buatkan komponen React yang memiliki input pencarian dan memfilter array siswa berdasarkan nama. Gunakan `useState` untuk menyimpan query pencarian dan render pesan saat tidak ada hasil."

**Prompt 2 (Fokus pada UI / Routing):**

> "Buat layout kartu siswa dengan foto, nama, kelas, dan hobi menggunakan CSS Module. Buat tata letak grid responsif untuk menampilkan beberapa kartu."

**Hasil Evaluasi Prompt:**
AI memberikan struktur kode yang cukup baik, namun saya perlu menyesuaikan beberapa nama kelas CSS dan properti data agar sesuai dengan desain saya. Prompt pertama berhasil memandu logika filtering, sementara prompt kedua membutuhkan koreksi minor pada struktur JSX dan penamaan CSS.

> AI memberikan kerangka yang benar, tapi saya memperbaiki detail `student.class` yang bentrok dengan keyword kelas dan menambahkan grid responsif.

---

## 🧩 3. Log Problem Solving

*Programmer sejati belajar dari error warna merah. Ceritakan minimal 1 masalah/bug paling menantang yang kamu temui selama satu pekan ini.*

- **Deskripsi Error / Bug:** Data siswa tidak muncul di halaman saat saya memindahkan file `data.js` ke folder `src/data.js` dan impor tidak berhasil.
    
    > Setelah pindah, aplikasi gagal merender karena jalur impor yang salah dan `students` undefined.
    
- **Langkah Investigasi:**
    
    > Saya memperiksa konsol browser, melihat error `Cannot read properties of undefined (reading 'filter')`, lalu mengecek kembali path impor di `App.jsx` dan memastikan `export default students` ada di `src/data.js`.
    
- **Kolaborasi dengan AI:**
    
    > Saya menanyakan kepada AI: "Kenapa saya mendapat error `Cannot read properties of undefined (reading 'filter')` pada array yang diimpor?" AI menyarankan untuk memastikan path file benar dan apakah data diekspor secara default.
    
- **Solusi Akhir:**
    
    > Ternyata saya harus mengimpor `students` dengan `import students from './data';` dari `App.jsx`, dan memastikan `src/data.js` mengekspor array dengan `export default students;`. Setelah diperbaiki, data muncul dan pencarian bekerja.

---

## ✨ 4. Refleksi Pribadi

*Setelah 1 pekan mengerjakan proyek ini dengan metode Vibecoding, pelajaran berharga apa yang kamu dapatkan tentang peran manusia sebagai 'Arsitek' dibandingkan AI sebagai 'Asisten Pengetik'?*

> Sebagai arsitek, saya menentukan struktur aplikasi, pemisahan komponen, dan keputusan desain logika. AI membantu menulis kode dan memberi ide solusi, tetapi masih perlu saya evaluasi, sesuaikan, dan validasi agar sesuai kebutuhan proyek.
