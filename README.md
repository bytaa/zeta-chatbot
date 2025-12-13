# zeta-chatbot
Zeta adalah sebuah bot WhatsApp yang berfungsi sebagai asisten otomatis dengan kemampuan AI dan beberapa perintah dasar. Bot ini dikembangkan menggunakan Node.js dan dirancang untuk memberikan respons cepat serta menyediakan fitur tanya jawab berbasis kecerdasan buatan.

✨ Fitur Utama Zeta

    Asisten AI (Kecerdasan Buatan):

        Pengguna dapat mengajukan pertanyaan apa pun kepada AI menggunakan perintah !ai <pertanyaan>.

        Bot akan memproses pertanyaan tersebut melalui modul Ai4Chat dan memberikan jawaban yang relevan.

    Balasan Otomatis (Anti-Spam):

        Bot memiliki fitur respons otomatis khusus. Jika ada pesan yang mengandung kata-kata yang mirip dengan "feby" (seperti feb, feby, peb, peby, febi, febyta, febby), bot akan mengirimkan balasan otomatis: "mohon ditunggu yaa, akan segera dibalas oleh feby :) (ini adalah balasan otomatis bot feby)".

        Fitur ini dilengkapi dengan Cooldown (Jeda Waktu) selama 1 jam. Artinya, balasan otomatis ini hanya akan terkirim sekali dalam satu jam per pengguna, untuk mencegah spam yang berlebihan.

📜 Daftar Perintah (Prefix: !)

Berikut adalah daftar perintah yang dapat digunakan oleh pengguna bot:
Perintah	Deskripsi	Contoh Penggunaan
!halo	Merespons sapaan ramah dari pengguna.	!halo
!hai	Merespons sapaan ramah dari pengguna.	!hai
!ping	Perintah sederhana untuk menguji respons bot.	!ping
!menu	Menampilkan daftar lengkap perintah bot yang tersedia.	!menu
!ai	Menanyakan pertanyaan ke AI (membutuhkan argumen).	!ai siapa presiden indonesia

🛠️ Detail Teknis

    Bahasa Pemrograman: JavaScript (Node.js)

    Panggilan Modul: Menggunakan modul Ai4Chat untuk memproses permintaan AI.

    Sistem Cooldown: Menerapkan Map bernama cooldownNama untuk melacak waktu terakhir setiap pengguna memicu respons otomatis "feby," dengan jeda waktu 1 jam (60×60×1000 milidetik).

    Logging: Setiap pesan masuk akan dicatat ke terminal dengan warna acak menggunakan modul chalk, membantu dalam pemantauan aktivitas bot.
