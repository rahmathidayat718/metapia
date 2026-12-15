/* ==========================================================================
   METAPIA — kuis.js
   Alurnya:
   1) Layar MULAI  : sapa siswa pakai nama login -> tombol "Mulai Kuis"
   2) Layar SOAL   : 15 soal pilihan ganda, langsung ketahuan benar/salah
                     (+ suara "ting-ting" / "tetot") + pembahasan singkat,
                     Kak Rara ikut komentar
   3) Layar HASIL  : nilai 0-100, jumlah soal / benar / salah, rekap tiap
                     nomor, nilai dikirim ke Google Sheet

   Tingkat soal (Mudah / Sedang / HOTS) SENGAJA DICAMPUR dan TIDAK
   ditampilkan ke siswa: urutannya persis seperti di kisi-kisi guru.

   Soal diambil dari docs/Soal_Kuis_Metapia_Revisi_Ahli_2.docx (revisi ahli).
   Nomor, jenis majas, TP, dan level kognitifnya ditulis di komentar tiap soal.

   Bisa juga pakai keyboard: tombol 1-4 / A-D buat jawab, Enter buat lanjut.
   ========================================================================== */

/* ==========================================================================
   1) DATA SOAL
   - perintah   : tulisan kecil di atas soal
   - kutipan    : kalimat/paragraf contoh (boleh dikosongin)
   - tanya      : pertanyaannya
   - pilihan    : 4 pilihan jawaban (urutan a, b, c, d)
   - jawaban    : index jawaban benar -> 0 = a, 1 = b, 2 = c, 3 = d
   - penjelasan : pembahasan, muncul setelah siswa menjawab
   ========================================================================== */
const PERINTAH = "Pilihlah jawaban yang paling tepat!";

const SOAL = [
  { // No. 1 — Umum, TP 1, C1 — Mudah
    tanya: "Majas adalah ....",
    pilihan: [
      "gaya bahasa yang memakai kata dengan arti sebenarnya",
      "gaya bahasa yang memakai kata kiasan agar lebih menarik",
      "gaya bahasa yang menceritakan kejadian sesuai kenyataan",
      "gaya bahasa yang memakai kata-kata baku sesuai kamus",
    ],
    jawaban: 1,
    penjelasan: "Majas adalah gaya bahasa yang memakai kata-kata kiasan, yaitu kata yang artinya bukan arti sebenarnya, supaya kalimat lebih hidup dan menarik.",
  },
  { // No. 2 — Metafora, TP 2, C3 — Sedang
    tanya: "Kalimat yang mengandung majas metafora adalah ....",
    pilihan: [
      "Matahari tersenyum hangat pagi ini.",
      "Ibu memasak seribu piring nasi setiap hari.",
      "Ibu adalah matahari bagi keluarga kami.",
      "Ibu memasak nasi di dapur setiap pagi.",
    ],
    jawaban: 2,
    penjelasan: "Ibu langsung disebut “matahari”, simbol pemberi kehangatan bagi keluarga. Ini metafora. Pilihan a personifikasi, pilihan b hiperbola, dan pilihan d bukan majas.",
  },
  { // No. 3 — Personifikasi, TP 3, C5 — HOTS
    tanya: "Kalimat “Sepatuku sudah sangat tua.” diubah menjadi majas personifikasi. Kalimat yang tepat adalah ....",
    pilihan: [
      "Sepatuku sudah dipakai selama seribu tahun.",
      "Sepatuku adalah kakek tua di rak sepatu.",
      "Sepatuku seperti kakek tua di rak sepatu.",
      "Sepatuku sudah lelah menemani langkahku.",
    ],
    jawaban: 3,
    penjelasan: "“Sudah lelah menemani langkahku” membuat sepatu seolah-olah bisa lelah seperti manusia. Pilihan a hiperbola, pilihan b metafora, pilihan c memakai kata “seperti”, jadi bukan personifikasi.",
  },
  { // No. 4 — Metafora, TP 1, C1 — Mudah
    tanya: "Ciri majas metafora adalah ....",
    pilihan: [
      "memakai kata lain atau simbol untuk mengganti makna sebenarnya",
      "membuat benda mati seolah-olah bisa berbuat seperti manusia",
      "melebih-lebihkan sesuatu agar terdengar lebih hebat dan kuat",
      "membandingkan dua hal dengan memakai kata seperti atau bagaikan",
    ],
    jawaban: 0,
    penjelasan: "Metafora memakai kata lain atau simbol untuk menggantikan makna sebenarnya, tanpa kata “seperti”. Contoh: “Sari adalah bintang kelas.”",
  },
  { // No. 5 — Hiperbola, TP 2, C3 — Sedang
    tanya: "Kalimat yang mengandung majas hiperbola adalah ....",
    pilihan: [
      "Tumpukan cucian itu menunggu ibu dengan sabar.",
      "Tumpukan cucian itu seperti bukit kecil di sudut.",
      "Tumpukan cucian itu dicuci ibu setiap hari Minggu.",
      "Tumpukan cucian di rumahku setinggi gunung.",
    ],
    jawaban: 3,
    penjelasan: "Cucian tidak mungkin setinggi gunung. Kalimat ini melebih-lebihkan, jadi hiperbola. Pilihan a personifikasi, pilihan b memakai kata “seperti”, pilihan c bukan majas.",
  },
  { // No. 6 — Personifikasi, TP 2, C5 — HOTS
    tanya: "Beni menulis kalimat “Gelas itu marah lalu jatuh dari meja.” Beni berpendapat kalimat itu majas metafora. Penilaian yang tepat terhadap pendapat Beni adalah ....",
    pilihan: [
      "tepat, karena gelas itu disamakan dengan benda lain",
      "tepat, karena kejadian dalam kalimat dilebih-lebihkan",
      "kurang tepat, karena gelas diberi sifat marah manusia",
      "kurang tepat, karena kalimat itu sesuai kenyataan",
    ],
    jawaban: 2,
    penjelasan: "Gelas dibuat seolah-olah bisa marah seperti manusia, jadi kalimat itu personifikasi, bukan metafora.",
  },
  { // No. 7 — Metafora, TP 2, C2 — Mudah
    perintah: "Bacalah kalimat berikut!",
    kutipan: "Andi selalu membaca buku setiap ada waktu luang. Teman-temannya menjulukinya kutu buku.",
    tanya: "Makna kutu buku pada kalimat tersebut adalah ....",
    pilihan: [
      "serangga kecil yang hidup di buku",
      "anak yang sangat suka membaca",
      "anak yang sering merobek halaman buku",
      "anak yang suka menjual buku bekas",
    ],
    jawaban: 1,
    penjelasan: "Kutu buku adalah metafora untuk orang yang sangat suka membaca. Andi bukan benar-benar kutu, tetapi disebut kutu buku karena selalu membaca.",
  },
  { // No. 8 — Umum, TP 2, C4 — HOTS
    perintah: "Perhatikan kalimat berikut!",
    kutipan: "(1) Lampu kelas itu berkedip mengantuk di sore hari.\n(2) Andi adalah kamus berjalan di kelas kami.\n(3) Tangisan adik membanjiri seluruh rumah.",
    tanya: "Jenis majas kalimat (1), (2), dan (3) secara berurutan adalah ....",
    pilihan: [
      "personifikasi, metafora, hiperbola",
      "metafora, personifikasi, hiperbola",
      "personifikasi, hiperbola, metafora",
      "hiperbola, metafora, personifikasi",
    ],
    jawaban: 0,
    penjelasan: "(1) Lampu “mengantuk” = personifikasi. (2) Andi “adalah kamus berjalan” = metafora. (3) Tangisan “membanjiri seluruh rumah” = hiperbola.",
  },
  { // No. 9 — Personifikasi, TP 2, C3 — Sedang
    tanya: "Contoh kalimat majas personifikasi adalah ....",
    pilihan: [
      "Jam dinding itu bulat seperti bulan purnama di langit.",
      "Jam dinding itu berbunyi setiap satu jam.",
      "Jam dinding itu memanggilku agar bangun.",
      "Jam dinding itu berdetak sejuta kali sehari.",
    ],
    jawaban: 2,
    penjelasan: "Jam dinding dibuat seolah-olah bisa memanggil seperti manusia. Ini personifikasi. Pilihan a memakai kata “seperti”, pilihan b bukan majas, dan pilihan d hiperbola.",
  },
  { // No. 10 — Hiperbola, TP 2, C2 — Mudah
    tanya: "Kalimat “Teriakan penonton itu mengguncang seluruh stadion.” termasuk majas ....",
    pilihan: ["metafora", "hiperbola", "personifikasi", "simile"],
    jawaban: 1,
    penjelasan: "Teriakan tidak mungkin benar-benar mengguncang stadion. Keadaannya dilebih-lebihkan supaya terasa sangat keras, jadi kalimat ini hiperbola.",
  },
  { // No. 11 — Metafora, TP 3, C5 — HOTS
    tanya: "Kalimat “Saat bertanding sepak bola, Rino sangat pemberani.” diubah menjadi majas metafora. Kalimat yang tepat adalah ....",
    pilihan: [
      "Rino adalah singa di lapangan sepak bola.",
      "Rino tidak pernah takut saat bertanding.",
      "Rino berani melawan seribu pemain sendirian.",
      "Bola pun takut setiap kali melihat Rino.",
    ],
    jawaban: 0,
    penjelasan: "Rino langsung disebut “singa”, simbol pemberani. Ini metafora. Pilihan b bukan majas, pilihan c hiperbola, dan pilihan d personifikasi karena bola dibuat seolah-olah bisa takut.",
  },
  { // No. 12 — Umum, TP 2, C3 — Sedang
    perintah: "Perhatikan kalimat berikut!",
    kutipan: "(1) Kucing itu tidur di atas kursi.\n(2) Bulan tersenyum di langit malam.\n(3) Ibu membeli sayur di pasar.\n(4) Suaranya menggelegar sampai ke ujung dunia.",
    tanya: "Kalimat yang mengandung majas ditunjukkan oleh nomor ....",
    pilihan: ["(1) dan (2)", "(1) dan (3)", "(2) dan (3)", "(2) dan (4)"],
    jawaban: 3,
    penjelasan: "Kalimat (2) personifikasi karena bulan dibuat seolah-olah bisa tersenyum. Kalimat (4) hiperbola karena suaranya dilebih-lebihkan sampai ke ujung dunia. Kalimat (1) dan (3) menceritakan keadaan sebenarnya, jadi bukan majas.",
  },
  { // No. 13 — Hiperbola, TP 3, C3 — Sedang
    kutipan: "Tugas dari guru hari ini ... di atas meja belajarku.",
    tanya: "Kata yang tepat untuk melengkapi kalimat bermajas hiperbola berikut adalah ....",
    pilihan: ["tersimpan rapi", "menggunung", "menungguku", "ada dua lembar"],
    jawaban: 1,
    penjelasan: "Tugas tidak mungkin benar-benar setinggi gunung, jadi “menggunung” melebih-lebihkan banyaknya tugas (hiperbola). “Menungguku” personifikasi, sedangkan “tersimpan rapi” dan “ada dua lembar” bukan majas.",
  },
  { // No. 14 — Hiperbola, TP 3, C5 — HOTS
    tanya: "Saat lomba lari, Tono berlari sangat cepat sehingga lawannya tertinggal jauh. Kalimat bermajas hiperbola yang paling tepat untuk menggambarkan kejadian itu adalah ....",
    pilihan: [
      "Lawan Tono tertinggal sejauh satu benua.",
      "Tono adalah kijang di lintasan lari itu.",
      "Lintasan lari itu bersorak menyambut Tono.",
      "Tono berlari seperti kijang di lintasan.",
    ],
    jawaban: 0,
    penjelasan: "“Tertinggal sejauh satu benua” sangat melebih-lebihkan jarak, jadi hiperbola. Pilihan b metafora, pilihan c personifikasi, pilihan d memakai kata “seperti”.",
  },
  { // No. 15 — Personifikasi, TP 3, C3 — Sedang
    kutipan: "Hujan ... jendela kamarku sepanjang malam.",
    tanya: "Kata yang tepat untuk melengkapi kalimat bermajas personifikasi berikut adalah ....",
    pilihan: ["turun deras di", "membasahi kaca", "mengetuk-ngetuk", "menetes pelan di"],
    jawaban: 2,
    penjelasan: "Mengetuk-ngetuk adalah perbuatan manusia. Hujan dibuat seolah-olah bisa mengetuk, jadi kalimatnya personifikasi. Pilihan lain menceritakan keadaan sebenarnya.",
  },
];

const HURUF = ["a", "b", "c", "d"];
const POIN_PER_SOAL = 100 / SOAL.length;

/* ==========================================================================
   2) STATE & ELEMEN
   ========================================================================== */
const user = getCurrentUser() || { nama: "Teman" };
const namaPanggilan = user.nama.split(" ")[0];

let idxSoal = 0;
let jumlahBenar = 0;
let jawabanSiswa = []; // index pilihan siswa per soal
let sudahJawab = false;
let suaraNyala = true;

const elCard = document.getElementById("kuisCard");

/* ==========================================================================
   3) KAK RARA — pose + balon kata (cara kerjanya sama kayak materi.js)
   ========================================================================== */
const GURU_POSE = {
  // pose yang sudah DISERAGAMKAN (kanvas, tinggi & posisi kaki sama) -> gak
  // getar waktu ganti pose / gerak bibir. Lihat docs/seragamkan-pose.py
  senyum: "assets/karakter/materi/guru-senyum.webp",
  bicara: "assets/karakter/materi/guru-bicara.webp",
  nunjuk: "assets/karakter/materi/guru-nunjuk.webp",
  // versi mulut tertutup -> gantian sama yang terbuka waktu ngomong (lip-sync)
  bicara_tutup: "assets/karakter/materi/guru-bicara-tutup.webp",
  nunjuk_tutup: "assets/karakter/materi/guru-nunjuk-tutup.webp",
};
const elGuru = document.getElementById("teacherSlot");
const elBubble = document.getElementById("bubbleGuru");
const elIsi = elBubble.querySelector(".speech-isi");
const poseEls = {};
let timerKetik = null;
let timerPose = null;

(function buatGuru() {
  elGuru.innerHTML = `<div class="tokoh-figure"><div class="tokoh-shadow"></div><div class="tokoh-body"></div></div>`;
  const body = elGuru.querySelector(".tokoh-body");
  Object.entries(GURU_POSE).forEach(([nama, src]) => {
    const img = document.createElement("img");
    img.decoding = "async"; // gambar dibongkar di belakang layar, halaman gak tersendat
    img.className = "pose";
    img.src = src;
    img.alt = "Ibu Rara";
    img.draggable = false;
    body.appendChild(img);
    poseEls[nama] = img;
  });
  aturRasioTokoh(elGuru, poseEls.senyum);
})();

function gantiPose(nama) {
  Object.entries(poseEls).forEach(([n, img]) => img.classList.toggle("is-active", n === nama));
}

/** di HP Kak Rara ada di atas kartu, jadi pose nunjuk-nya gak dipakai */
const layarHP = window.matchMedia("(max-width:820px), (orientation:portrait) and (max-width:1100px)");

/**
 * Kak Rara ngomong: teks diketik huruf per huruf.
 * poseNgomong : pose selama ngetik, poseAkhir : pose setelah selesai
 */
function guruBilang(teks, { poseNgomong = "bicara", poseAkhir = "senyum" } = {}) {
  clearTimeout(timerKetik);
  clearTimeout(timerPose);
  if (layarHP.matches && poseAkhir === "nunjuk") poseAkhir = "senyum";

  elBubble.classList.add("is-show");
  elIsi.textContent = "";
  gantiPose(poseNgomong);
  elGuru.classList.add("is-talking");
  mulaiMulut(poseNgomong);

  let i = 0;
  (function ketik() {
    if (i < teks.length) {
      elIsi.textContent += teks.charAt(i++);
      timerKetik = setTimeout(ketik, 22);
    } else {
      hentikanMulut();
      gantiPose(poseNgomong);
      elGuru.classList.remove("is-talking");
      timerPose = setTimeout(() => gantiPose(poseAkhir), 200);
    }
  })();
}

/** mulut buka-tutup: gonta-ganti pose "x" <-> "x_tutup" selama ngomong */
let timerMulut = null;
function mulaiMulut(pose) {
  hentikanMulut();
  if (!poseEls[pose + "_tutup"]) return;
  let buka = true;
  (function kedip() {
    buka = !buka;
    gantiPose(buka ? pose : pose + "_tutup");
    timerMulut = setTimeout(kedip, 90 + Math.random() * 110);
  })();
}
function hentikanMulut() {
  clearTimeout(timerMulut);
}

function acak(daftar) {
  return daftar[Math.floor(Math.random() * daftar.length)];
}

/* ==========================================================================
   4) SUARA (Web Audio API — gak butuh file mp3)
   ========================================================================== */
let audioCtx = null;
let keluaran = null; // penguat + pembatas: suara lebih keras tapi gak pecah
function nada(frekuensi, mulai, durasi, volume = 0.08, tipe = "sine") {
  if (!suaraNyala) return;
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audioCtx = new AC();
    const pembatas = audioCtx.createDynamicsCompressor();
    pembatas.threshold.value = -8; pembatas.knee.value = 4; pembatas.ratio.value = 12;
    pembatas.attack.value = 0.003; pembatas.release.value = 0.15;
    keluaran = audioCtx.createGain();
    keluaran.gain.value = 4;
    keluaran.connect(pembatas).connect(audioCtx.destination);
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
  const t = audioCtx.currentTime + mulai;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = tipe;
  osc.frequency.setValueAtTime(frekuensi, t);
  gain.gain.setValueAtTime(volume, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + durasi);
  osc.connect(gain).connect(keluaran);
  osc.start(t);
  osc.stop(t + durasi);
}
/* musik latar kuis (santai, lihat js/musik.js). Ikut tombol suara. */
const musikKuis = window.MusikLatar ? new MusikLatar("kuis", { nyala: () => suaraNyala }) : null;

// benar: "ting-ting-ting" naik, dibikin keras (dobel sine + triangle)
function suaraBenar() {
  [[523, 0, 0.18], [659, 0.12, 0.18], [784, 0.24, 0.4]].forEach(([f, m, d]) => {
    nada(f, m, d, 0.3); nada(f, m, d, 0.2, "triangle");
  });
}
// salah: bunyi buzzer "te-tot" yang keras. Nadanya sengaja gak terlalu rendah
// (dulu 220 Hz, pelan) supaya tetap jelas di speaker HP/laptop.
function suaraSalah() {
  nada(370, 0, 0.26, 0.35, "square"); nada(370, 0, 0.26, 0.3, "sawtooth"); // "te"
  nada(185, 0.28, 0.6, 0.35, "square"); nada(185, 0.28, 0.6, 0.3, "sawtooth"); // "tot"
}
function suaraKlik() { nada(600, 0, 0.08, 0.05); }
function suaraSelesai() { [523, 659, 784, 1047].forEach((f, i) => nada(f, i * 0.12, 0.3)); }

/* ==========================================================================
   5) LAYAR MULAI
   ========================================================================== */
function esc(teks) {
  const d = document.createElement("div");
  d.textContent = teks;
  return d.innerHTML;
}

function renderMulai() {
  elCard.innerHTML = `
    <div class="layar">
      <div class="layar-tengah">
        <div class="lencana">📝</div>
        <h1>Kuis Majas</h1>
        <p class="sapa">Halo, <b>${esc(user.nama)}</b>! Ayo, uji seberapa pandai kamu mengenali majas!</p>
        <div class="info-kuis">
          <span><i class="fa-solid fa-list-ol"></i> ${SOAL.length} soal</span>
          <span><i class="fa-solid fa-circle-check"></i> Pilihan ganda</span>
          <span><i class="fa-solid fa-star"></i> Nilai maks. 100</span>
        </div>
        <button class="comic-btn comic-btn-primary btn-besar" id="btnMulai">
          Mulai Kuis! <i class="fa-solid fa-play"></i>
        </button>
      </div>
    </div>`;
  document.getElementById("btnMulai").addEventListener("click", mulaiKuis);
}

function mulaiKuis() {
  suaraKlik();
  if (musikKuis) musikKuis.mulai(); // mulai setelah tombol ditekan (aturan browser)
  idxSoal = 0;
  jumlahBenar = 0;
  jawabanSiswa = [];
  renderSoal();
}

/* ==========================================================================
   6) LAYAR SOAL
   ========================================================================== */
function renderSoal() {
  const s = SOAL[idxSoal];
  sudahJawab = false;
  // kutipan 1 baris diberi tanda petik; daftar kalimat (1)(2)(3) tidak
  const kutipan = s.kutipan ? (s.kutipan.includes("\n") ? esc(s.kutipan) : `“${esc(s.kutipan)}”`) : "";

  elCard.innerHTML = `
    <div class="layar">
      <div class="kuis-head">
        <span class="kuis-nomor">Soal ${idxSoal + 1}<small>/${SOAL.length}</small></span>
        <div class="kuis-bar"><span style="width:${(idxSoal / SOAL.length) * 100}%"></span></div>
        <span class="kuis-skor" id="skor"><i class="fa-solid fa-star"></i> ${Math.round(jumlahBenar * POIN_PER_SOAL)}</span>
        <button class="btn-suara ${suaraNyala ? "" : "is-muted"}" id="btnSuara" title="Nyalakan/matikan suara">
          <i class="fa-solid ${suaraNyala ? "fa-volume-high" : "fa-volume-xmark"}"></i>
        </button>
      </div>

      <div class="kuis-body">
        <span class="kuis-perintah">${esc(s.perintah || PERINTAH)}</span>
        ${kutipan ? `<blockquote class="kuis-kutipan">${kutipan}</blockquote>` : ""}
        <h2 class="kuis-tanya">${esc(s.tanya)}</h2>

        <div class="kuis-pilihan">
          ${s.pilihan.map((p, i) => `
            <button class="opsi" data-i="${i}">
              <span class="opsi-huruf">${HURUF[i]}</span>
              <span class="opsi-teks">${esc(p)}</span>
            </button>`).join("")}
        </div>

        <div class="kuis-umpan" id="umpan" hidden></div>
      </div>
    </div>`;

  elCard.querySelectorAll(".opsi").forEach((btn) =>
    btn.addEventListener("click", () => pilihJawaban(Number(btn.dataset.i)))
  );
  document.getElementById("btnSuara").addEventListener("click", gantiSuara);

  guruBilang(
    acak([
      `Soal nomor ${idxSoal + 1}! Baca baik-baik, ya.`,
      `Ayo, ${namaPanggilan}, kamu pasti bisa!`,
      `Soal ${idxSoal + 1}. Pelan-pelan saja, tidak usah terburu-buru.`,
      `Coba perhatikan soal ini baik-baik!`,
    ]),
    { poseAkhir: "nunjuk" }
  );
}

function pilihJawaban(i) {
  if (sudahJawab) return;
  sudahJawab = true;

  const s = SOAL[idxSoal];
  const benar = i === s.jawaban;
  jawabanSiswa[idxSoal] = i;
  if (benar) jumlahBenar++;

  // warnai pilihan: yang benar hijau, pilihan salah merah, sisanya redup
  elCard.querySelectorAll(".opsi").forEach((btn, j) => {
    btn.disabled = true;
    if (j === s.jawaban) btn.classList.add("is-benar");
    else if (j === i) btn.classList.add("is-salah");
    else btn.classList.add("is-redup");
  });

  // update skor & progres
  const elSkor = document.getElementById("skor");
  elSkor.innerHTML = `<i class="fa-solid fa-star"></i> ${Math.round(jumlahBenar * POIN_PER_SOAL)}`;
  if (benar) elSkor.classList.add("is-naik");
  elCard.querySelector(".kuis-bar span").style.width = `${((idxSoal + 1) / SOAL.length) * 100}%`;

  // umpan balik + tombol lanjut
  const terakhir = idxSoal === SOAL.length - 1;
  const umpan = document.getElementById("umpan");
  umpan.className = `kuis-umpan ${benar ? "is-benar" : "is-salah"}`;
  umpan.innerHTML = `
    <span class="umpan-ikon">${benar ? "🎉" : "💡"}</span>
    <p class="umpan-teks">
      <strong>${benar ? "Benar!" : `Belum tepat. Jawabannya ${HURUF[s.jawaban]}.`}</strong>
      ${esc(s.penjelasan)}
    </p>
    <button class="comic-btn comic-btn-primary" id="btnLanjut">
      ${terakhir ? 'Lihat Nilai <i class="fa-solid fa-flag-checkered"></i>' : 'Lanjut <i class="fa-solid fa-arrow-right"></i>'}
    </button>`;
  umpan.hidden = false;
  document.getElementById("btnLanjut").addEventListener("click", lanjut);
  document.getElementById("btnLanjut").focus({ preventScroll: true });
  // di HP kotak penjelasan + tombol Lanjut ada di bawah layar -> gulir ke sana
  if (layarHP.matches) setTimeout(() => gulirTerlihat(document.getElementById("btnLanjut")), 60);

  if (benar) {
    suaraBenar();
    guruBilang(acak([
      `Hebat, ${namaPanggilan}! Jawabanmu benar! 🎉`,
      "Tepat sekali! Kamu pandai mengenali majas! ⭐",
      "Bagus! Benar sekali! 👏",
      "Mantap! Ayo, lanjut ke soal berikutnya!",
    ]));
  } else {
    suaraSalah();
    guruBilang(acak([
      "Hmm, belum tepat. Tidak apa-apa, baca penjelasannya, ya! 💡",
      "Yah, sedikit lagi! Coba lihat penjelasannya.",
      "Belum benar, tetapi kamu sudah berani mencoba! 💪",
    ]), { poseAkhir: "bicara" });
  }
}

function lanjut() {
  if (!sudahJawab) return;
  suaraKlik();
  if (idxSoal < SOAL.length - 1) {
    idxSoal++;
    renderSoal();
  } else {
    renderHasil();
  }
}

function gantiSuara() {
  suaraNyala = !suaraNyala;
  const btn = document.getElementById("btnSuara");
  btn.classList.toggle("is-muted", !suaraNyala);
  btn.innerHTML = `<i class="fa-solid ${suaraNyala ? "fa-volume-high" : "fa-volume-xmark"}"></i>`;
}

/* ==========================================================================
   7) LAYAR HASIL
   ========================================================================== */
function renderHasil() {
  if (musikKuis) musikKuis.berhenti();
  const nilai = Math.round(jumlahBenar * POIN_PER_SOAL);
  const salah = SOAL.length - jumlahBenar;
  const jumlahBintang = nilai >= 80 ? 3 : nilai >= 60 ? 2 : nilai > 0 ? 1 : 0;
  const pesan =
    nilai === 100 ? "Sempurna! Kamu juara majas! 🏆" :
    nilai >= 80 ? "Hebat sekali! Kamu sudah paham majas! 🌟" :
    nilai >= 60 ? "Bagus! Sedikit lagi jadi ahli majas! 👍" :
    "Ayo, semangat! Baca materinya lagi, lalu coba lagi, ya! 💪";

  elCard.innerHTML = `
    <div class="layar">
      <div class="layar-tengah">
        <div class="bintang">
          ${[0, 1, 2].map((i) => `<i class="fa-solid fa-star ${i < jumlahBintang ? "is-nyala" : ""}"></i>`).join("")}
        </div>
        <h1>Kuis Selesai!</h1>
        <div class="nilai-bulat"><b>${nilai}</b><small>NILAI</small></div>
        <div class="hasil-jumlah">
          <div class="kotak-jumlah"><small>Jumlah Soal</small><b>${SOAL.length}</b></div>
          <div class="kotak-jumlah is-benar"><small>Benar</small><b>${jumlahBenar}</b></div>
          <div class="kotak-jumlah is-salah"><small>Salah</small><b>${salah}</b></div>
        </div>
        <p class="sapa">${pesan}</p>
        <div class="rekap" aria-label="Rekap jawaban">
          ${SOAL.map((s, i) => `<span class="${jawabanSiswa[i] === s.jawaban ? "is-benar" : "is-salah"}" title="Soal ${i + 1}">${i + 1}</span>`).join("")}
        </div>
        <p class="status-kirim" id="statusKirim"></p>
        <div class="tombol-baris">
          <button class="comic-btn comic-btn-ghost" id="btnUlang"><i class="fa-solid fa-rotate-right"></i> Ulangi Kuis</button>
          <a class="comic-btn comic-btn-primary" href="game.html">Lanjut ke Game <i class="fa-solid fa-gamepad"></i></a>
        </div>
      </div>
    </div>`;
  document.getElementById("btnUlang").addEventListener("click", mulaiKuis);

  suaraSelesai();
  if (nilai >= 70) tebarKonfeti();
  guruBilang(nilai >= 70 ? `Selamat, ${namaPanggilan}! Nilaimu ${nilai}! 🎉` : `Nilaimu ${nilai}. Ayo, belajar lagi! Kamu pasti bisa!`);

  simpanNilai(nilai, salah);
}

function tebarKonfeti() {
  const warna = ["#FFC93C", "#FF7AAE", "#4FC3F7", "#3FDDB0", "#8A6BFF"];
  for (let i = 0; i < 60; i++) {
    const k = document.createElement("div");
    k.className = "konfeti";
    k.style.left = `${Math.random() * 100}vw`;
    k.style.background = warna[i % warna.length];
    k.style.animationDuration = `${2 + Math.random() * 2}s`;
    k.style.animationDelay = `${Math.random() * 0.8}s`;
    document.body.appendChild(k);
    setTimeout(() => k.remove(), 5000);
  }
}

/* ==========================================================================
   8) SIMPAN NILAI — ke browser (buat Dashboard) + kirim ke Google Sheet
   ========================================================================== */
async function simpanNilai(nilai, salah) {
  // a) simpan di browser (buat Dashboard), fungsinya ada di js/sheet.js
  simpanNilaiLokal(user.nama, nilai);

  // b) kirim ke Google Sheet (URL-nya diatur di js/sheet.js). Di sheet,
  //    nilai otomatis masuk ke tab tanggal hari ini, mis. "Kuis 07-10-2026"
  const elStatus = document.getElementById("statusKirim");
  if (!GOOGLE_SHEET_URL) {
    elStatus.textContent = "Nilai tersimpan di perangkat ini.";
    return;
  }
  elStatus.textContent = "Mengirim nilai kepada guru...";
  // gagal -> otomatis masuk antrean & dikirim ulang nanti (lihat js/sheet.js)
  const kirim = await kirimData({
    aksi: "nilai",
    nama: user.nama,
    pin: user.pin,
    nilai,
    benar: jumlahBenar,
    salah,
    jawaban: jawabanSiswa.map((j) => HURUF[j]).join(""),
  });
  const pesan = pesanKirim(kirim, "Nilai");
  elStatus.textContent = pesan.teks;
  elStatus.className = `status-kirim ${pesan.kelas}`;
}

/* ==========================================================================
   9) KEYBOARD: 1-4 / A-D = jawab, Enter = lanjut
   ========================================================================== */
document.addEventListener("keydown", (e) => {
  if (!elCard.querySelector(".kuis-pilihan")) return; // cuma di layar soal
  const k = e.key.toLowerCase();
  const idx = ["1", "2", "3", "4"].indexOf(k) >= 0 ? Number(k) - 1 : HURUF.indexOf(k);
  if (idx >= 0 && !sudahJawab) pilihJawaban(idx);
  else if (e.key === "Enter" && sudahJawab && document.activeElement?.id !== "btnLanjut") lanjut();
});

/* ==========================================================================
   10) MULAI!
   ========================================================================== */
gantiPose("senyum");
renderMulai();
setTimeout(() => {
  // sapa cuma kalau masih di layar mulai (belum keburu klik "Mulai Kuis")
  if (document.getElementById("btnMulai")) guruBilang(`Halo, ${namaPanggilan}! Siap mengerjakan kuis majas? 💪`);
}, 400);
