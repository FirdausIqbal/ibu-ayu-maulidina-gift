/**
 * data.js
 * Seluruh konten teks, nama penerima, daftar slide proyektor, dan paragraf kartu ucapan.
 * Edit file ini untuk menyesuaikan isi tanpa menyentuh file HTML atau logika scene.
 */
(function (app) {
  app.data = {
    recipientName: "Ibu Ayu Maulidina",
    pageTitle: "Arsip Ulang Tahun — Ayu Maulidina",
    archiveMeta: {
      code: "DOC-BDAY-01",
      dateStamp: "14 DESEMBER 2026",
    },

    scene1: {
      kicker: "REEL 01 // PEMBUKA",
      hint: "Tarik untuk nyalakan lampu",
      subhint: "Geser tali ke bawah, ketuk, atau tekan Enter",
    },

    scene2: {
      kicker: "REEL 02 // SUARA LATAR",
      title: "Putar Piringan Kenangan",
      idleStatus: "Piringan dalam keadaan diam.",
      playingStatus: "Piringan berputar — musik latar aktif.",
      fallbackStatus: "Trek audio tidak ditemukan — lanjutkan dalam mode senyap.",
      startButton: "Nyalakan Musik",
      nextButton: "Lanjut",
    },

    scene3: {
      kicker: "REEL 03 // PROYEKSI ARSIP",
      prevButton: "Sebelumnya",
      nextButton: "Berikutnya",
      continueButton: "Lanjut ke Kue Ulang Tahun",
      skipButton: "Lanjut langsung",
      slides: [
        {
          image: "assets/images/slide-01.jpeg",
          alt: "Ilustrasi arsip pagi hangat dan secangkir kopi di dekat jendela",
          dateStamp: "14 DES 2023",
          location: "RUANG TENGAH // PAGI HARI",
          caption: "Hal-hal baik sering dimulai dari pagi yang tenang dan langkah-langkah kecil yang konsisten.",
        },
        {
          image: "assets/images/slide-02.jpeg",
          alt: "Ilustrasi arsip kamera analog dan gulungan film kenangan",
          dateStamp: "07 APR 2024",
          location: "CATATAN PERJALANAN // REEL 02",
          caption: "Setiap tawa dan jeda di tengah hari punya caranya sendiri untuk tinggal lebih lama di ingatan.",
        },
        {
          image: "assets/images/slide-03.jpeg",
          alt: "Ilustrasi arsip lampu jalan hangat di malam hari",
          dateStamp: "22 AGU 2025",
          location: "JALAN SORE // LAMPU TUNGSTEN",
          caption: "Di antara hari-hari yang ramai maupun sunyi, selalu ada cahaya hangat yang menuntun pulang.",
        },
        {
          image: "assets/images/slide-04.jpeg",
          alt: "Ilustrasi arsip buku catatan dengan stempel merah",
          dateStamp: "14 DES 2026",
          location: "BABAK BARU // HARI INI",
          caption: "Lembar tahun yang baru siap ditulis—semoga penuh cerita baik yang layak dirayakan.",
        },
      ],
    },

    scene4: {
      kicker: "REEL 04 // HARAPAN & LILIN",
      titleLight: "Nyalakan Lilin",
      titleBlow: "Buat Harapan & Tiup",
      titleDone: "Lilin Telah Padam",
      instructionLight: "Ketuk tiap lilin atau tekan tombol di bawah.",
      instructionBlow: "Tahan tombol untuk meniup semua lilin hingga padam.",
      instructionDone: "Semoga segala harapan baik menemukan jalannya.",
      lightButton: "Nyalakan lilin",
      blowButton: "Tahan untuk tiup lilin",
      continueButton: "Lanjut ke Kartu Ucapan",
    },

    scene5: {
      kicker: "REEL 05 // SURAT ARSIP",
      titlePrefix: "Untuk",
      stampLabel: "CATATAN",
      nextButton: "Paragraf berikutnya",
      fullButton: "Tampilkan surat lengkap",
      continueButton: "Lanjut ke Penutup",
      closeModalButton: "Tutup surat",
      modalTitle: "Surat Lengkap",
      letter: {
        salutation: "Hai Ibu Ayu Maulidina,",
        paragraphs: [
          "Selamat ulang tahun. Di sela waktu yang berjalan begitu cepat, arsip kecil ini dibuat agar kamu punya satu ruang tenang untuk berhenti sejenak dan merayakan dirimu sendiri.",
          "Terima kasih sudah bertumbuh sejauh ini—melewati hari-hari yang mudah maupun hari-hari yang diam-diam menguji kesabaranmu dengan keteguhan yang luar biasa.",
          "Semoga di usia yang baru, kesehatan selalu menyertai langkahmu, hal-hal baik datang tepat pada waktunya, dan hatimu selalu menemukan alasan sederhana untuk merasa hangat.",
          "Teruslah melangkah dengan caramu yang jujur dan penuh cahaya. Dunia selalu lebih baik dengan kehadiranmu di dalamnya.",
        ],
        signature: "Dengan doa terbaik,\nTim Harjasari",
      },
    },

    scene6: {
      stamp: "ARSIP TERSIMPAN",
      title: "Selamat Ulang Tahun, Ibu Ayu Maulidina",
      message: "Terima kasih telah membuka seluruh gulungan kenangan hari ini. Semoga tahun barumu dipenuhi ketenangan dan kebahagiaan.",
      meta: "DOC-BDAY-01 // SELESAI",
      restartButton: "Kembali ke awal",
    },
  };
})(window.BirthdayApp = window.BirthdayApp || {});
