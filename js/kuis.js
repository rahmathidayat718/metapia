/* ==========================================================================
   METAPIA — kuis.js
   Alurnya:
   1) Layar MULAI      : sapa siswa pakai nama login -> tombol "Mulai Kuis"
   2) Layar SOAL       : 15 soal pilihan ganda. Siswa cuma MEMILIH jawaban
                         (boleh diganti / mundur ke soal sebelumnya), benar
                         atau salahnya BELUM ditunjukkan.
   3) Layar HASIL      : nilai 0-100 (benar / 15), bintang, rekap benar/salah
                         tiap nomor, nilai dikirim ke Google Sheet
   4) Layar PEMBAHASAN : dibuka dari layar hasil. Per soal ditunjukkan
                         jawaban siswa benar/salah (+ suara), kunci, dan
                         pembahasannya.

   Tingkat soal (Mudah / Sedang / HOTS) SENGAJA DICAMPUR dan TIDAK
   ditampilkan ke siswa: urutannya persis seperti di kisi-kisi guru.

   Soal diambil dari docs/Soal_Kuis_Metapia_Revisi.docx (revisi ahli
   media). Nomor, TP, dan level kognitifnya ditulis di komentar tiap soal.

   Bisa juga pakai keyboard: tombol 1-4 / A-D buat memilih, Enter buat lanjut.
   ========================================================================== */

/* ==========================================================================
   1) DATA SOAL
   - perintah   : tulisan kecil di atas soal
   - kutipan    : kalimat/paragraf contoh (boleh dikosongin)
   - tanya      : pertanyaannya
   - pilihan    : 4 pilihan jawaban (urutan a, b, c, d)
   - jawaban    : index jawaban benar -> 0 = a, 1 = b, 2 = c, 3 = d
   - penjelasan : pembahasan, muncul di layar Pembahasan setelah kuis selesai
   ========================================================================== */
const PERINTAH = "Pilihlah jawaban yang paling tepat!";

const SOAL = [
  { // No. 1 — TP 1, C1 — Mudah
    tanya: "Majas adalah ....",
    pilihan: [
      "gaya bahasa yang memakai kata dengan arti sebenarnya",
      "gaya bahasa yang memakai kata kiasan agar lebih menarik",
      "kalimat yang menceritakan kejadian sesuai kenyataan",
      "kalimat yang memakai banyak kata sulit agar terlihat pintar",
    ],
    jawaban: 1,
    penjelasan: "Majas adalah gaya bahasa yang memakai kata-kata kiasan, yaitu kata yang artinya bukan arti sebenarnya, supaya kalimat lebih hidup dan menarik.",
  },
  { // No. 2 — TP 2, C3 — Sedang
    tanya: "Kalimat yang mengandung majas metafora adalah ....",
    pilihan: [
      "Ibu bagaikan matahari bagi keluarga kami.",
      "Matahari tersenyum hangat pada keluarga kami.",
      "Ibu adalah matahari bagi keluarga kami.",
      "Ibu memasak seribu piring untuk keluarga kami.",
    ],
    jawaban: 2,
    penjelasan: "Ibu langsung disebut “matahari”, simbol pemberi kehangatan. Ini metafora. Pilihan a memakai kata “bagaikan”, jadi bukan metafora. Pilihan b personifikasi, pilihan d hiperbola.",
  },
  { // No. 3 — TP 3, C5 — HOTS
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
  { // No. 4 — TP 1, C1 — Mudah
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
  { // No. 5 — TP 2, C3 — Sedang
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
  { // No. 6 — TP 2, C5 — HOTS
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
  { // No. 7 — TP 1, C2 — Mudah
    tanya: "Tujuan penulis menggunakan majas dalam sebuah tulisan adalah ....",
    pilihan: [
      "agar tulisan menjadi lebih singkat dan cepat dibaca",
      "agar tulisan terasa lebih hidup, indah, dan menarik",
      "agar tulisan berisi kejadian yang sesuai kenyataan",
      "agar tulisan memakai banyak kata dari bahasa asing",
    ],
    jawaban: 1,
    penjelasan: "Majas dipakai supaya tulisan terasa lebih hidup, indah, dan menarik dibaca.",
  },
  { // No. 8 — TP 2, C4 — HOTS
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
  { // No. 9 — TP 2, C3 — Sedang
    tanya: "Contoh kalimat majas personifikasi adalah ....",
    pilihan: [
      "Pintu itu seperti mulut raksasa yang terbuka.",
      "Pintu itu adalah penjaga setia rumah kami.",
      "Pintu itu menjerit kesakitan saat dibuka.",
      "Pintu itu dibuka seribu kali dalam sehari.",
    ],
    jawaban: 2,
    penjelasan: "Pintu dibuat seolah-olah bisa menjerit kesakitan seperti manusia. Ini personifikasi. Pilihan a memakai kata “seperti”, pilihan b metafora, pilihan d hiperbola.",
  },
  { // No. 10 — TP 1, C1 — Mudah
    tanya: "Majas yang membuat benda mati seolah-olah bisa berbuat dan merasa seperti manusia disebut ....",
    pilihan: ["metafora", "personifikasi", "hiperbola", "simile"],
    jawaban: 1,
    penjelasan: "Personifikasi membuat benda mati seolah-olah bisa berbuat dan merasa seperti manusia.",
  },
  { // No. 11 — TP 3, C5 — HOTS
    tanya: "Kalimat “Rino sangat pemberani.” diubah menjadi majas metafora. Kalimat yang tepat adalah ....",
    pilihan: [
      "Rino adalah singa di lapangan sepak bola.",
      "Rino seperti singa di lapangan sepak bola.",
      "Rino berani melawan seribu musuh sendirian.",
      "Lapangan bola gemetar melihat Rino datang.",
    ],
    jawaban: 0,
    penjelasan: "Rino langsung disebut “singa”, simbol pemberani. Ini metafora. Pilihan b memakai kata “seperti”, jadi bukan metafora. Pilihan c hiperbola, pilihan d personifikasi.",
  },
  { // No. 12 — TP 2, C3 — Sedang
    tanya: "Kalimat yang bukan majas adalah ....",
    pilihan: [
      "Sepeda tua itu lelah menunggu pemiliknya.",
      "Keringatnya bercucuran sebanyak air laut.",
      "Ayah adalah pahlawan bagi keluarga kami.",
      "Kucing itu tidur nyenyak di atas kursi.",
    ],
    jawaban: 3,
    penjelasan: "“Kucing itu tidur nyenyak di atas kursi” menceritakan keadaan sebenarnya, tanpa kiasan. Pilihan a personifikasi, pilihan b hiperbola, pilihan c metafora.",
  },
  { // No. 13 — TP 1, C2 — Mudah
    tanya: "Majas hiperbola memiliki ciri ....",
    pilihan: [
      "memakai kata lain atau simbol untuk mengganti makna sebenarnya",
      "mengungkapkan sesuatu secara berlebihan dari keadaan sebenarnya",
      "membuat benda mati seolah-olah bisa berbuat seperti manusia",
      "membandingkan dua hal yang berbeda dengan kata seperti atau bagaikan",
    ],
    jawaban: 1,
    penjelasan: "Hiperbola melebih-lebihkan keadaan yang sebenarnya, misalnya “PR-ku segunung”.",
  },
  { // No. 14 — TP 3, C5 — HOTS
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
  { // No. 15 — TP 3, C3 — Sedang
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
let mode = "mulai"; // "mulai" | "soal" | "hasil" | "bahas"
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

function suaraBenar() { nada(523, 0, 0.15); nada(659, 0.1, 0.15); nada(784, 0.2, 0.3); }
// suara salah: dulu nadanya terlalu rendah (220 Hz) & pelan -> di speaker HP/
// laptop hampir gak kedengeran. Sekarang lebih tinggi, gelombang kotak, & keras.
function suaraSalah() {
  nada(392, 0, 0.22, 0.3, "square"); nada(392, 0, 0.22, 0.3, "sawtooth");
  nada(262, 0.2, 0.45, 0.3, "square"); nada(262, 0.2, 0.45, 0.3, "sawtooth");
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
  hasilTersimpan = null;
  renderSoal();
}

/* ==========================================================================
   6) LAYAR SOAL — siswa cuma memilih, benar/salah belum ditunjukkan
   ========================================================================== */
function tombolSuaraHTML() {
  return `<button class="btn-suara ${suaraNyala ? "" : "is-muted"}" id="btnSuara" title="Nyalakan/matikan suara">
          <i class="fa-solid ${suaraNyala ? "fa-volume-high" : "fa-volume-xmark"}"></i>
        </button>`;
}

/** isi soal (perintah, kutipan, pertanyaan, pilihan) — dipakai layar soal & pembahasan */
function isiSoalHTML(s) {
  // kutipan 1 baris diberi tanda petik; daftar kalimat (1)(2)(3) tidak
  const kutipan = s.kutipan ? (s.kutipan.includes("\n") ? esc(s.kutipan) : `“${esc(s.kutipan)}”`) : "";
  return `
        <span class="kuis-perintah">${esc(s.perintah || PERINTAH)}</span>
        ${kutipan ? `<blockquote class="kuis-kutipan">${kutipan}</blockquote>` : ""}
        <h2 class="kuis-tanya">${esc(s.tanya)}</h2>

        <div class="kuis-pilihan">
          ${s.pilihan.map((p, i) => `
            <button class="opsi" data-i="${i}">
              <span class="opsi-huruf">${HURUF[i]}</span>
              <span class="opsi-teks">${esc(p)}</span>
            </button>`).join("")}
        </div>`;
}

function jumlahTerjawab() {
  return jawabanSiswa.filter((j) => j !== undefined).length;
}

function renderSoal() {
  mode = "soal";
  const s = SOAL[idxSoal];
  const terakhir = idxSoal === SOAL.length - 1;

  elCard.innerHTML = `
    <div class="layar">
      <div class="kuis-head">
        <span class="kuis-nomor">Soal ${idxSoal + 1}<small>/${SOAL.length}</small></span>
        <div class="kuis-bar"><span style="width:${(jumlahTerjawab() / SOAL.length) * 100}%"></span></div>
        ${tombolSuaraHTML()}
      </div>

      <div class="kuis-body">
        ${isiSoalHTML(s)}

        <div class="kuis-navigasi">
          ${idxSoal > 0 ? `<button class="comic-btn comic-btn-ghost" id="btnSebelumnya"><i class="fa-solid fa-arrow-left"></i> Sebelumnya</button>` : "<span></span>"}
          <button class="comic-btn comic-btn-primary" id="btnLanjut" ${jawabanSiswa[idxSoal] === undefined ? "disabled" : ""}>
            ${terakhir ? 'Selesai <i class="fa-solid fa-flag-checkered"></i>' : 'Lanjut <i class="fa-solid fa-arrow-right"></i>'}
          </button>
        </div>
      </div>
    </div>`;

  tandaiPilihan();
  elCard.querySelectorAll(".opsi").forEach((btn) =>
    btn.addEventListener("click", () => pilihJawaban(Number(btn.dataset.i)))
  );
  document.getElementById("btnSuara").addEventListener("click", gantiSuara);
  document.getElementById("btnLanjut").addEventListener("click", lanjut);
  document.getElementById("btnSebelumnya")?.addEventListener("click", sebelumnya);

  guruBilang(
    acak([
      `Soal nomor ${idxSoal + 1}! Baca baik-baik, ya.`,
      `Ayo, ${namaPanggilan}, kamu pasti bisa!`,
      `Soal ${idxSoal + 1}. Pelan-pelan saja, tidak usah terburu-buru.`,
      "Coba perhatikan soal ini baik-baik!",
    ]),
    { poseAkhir: "nunjuk" }
  );
}

/** pilihan yang sedang dipilih siswa diberi tanda (bukan tanda benar/salah) */
function tandaiPilihan() {
  elCard.querySelectorAll(".opsi").forEach((btn, j) =>
    btn.classList.toggle("is-pilih", j === jawabanSiswa[idxSoal])
  );
}

function pilihJawaban(i) {
  if (mode !== "soal") return;
  suaraKlik();
  jawabanSiswa[idxSoal] = i;
  tandaiPilihan();
  elCard.querySelector(".kuis-bar span").style.width = `${(jumlahTerjawab() / SOAL.length) * 100}%`;

  const btnLanjut = document.getElementById("btnLanjut");
  btnLanjut.disabled = false;
  btnLanjut.focus({ preventScroll: true });
  // di HP tombol Lanjut ada di bawah layar -> gulir ke sana
  if (layarHP.matches) setTimeout(() => gulirTerlihat(btnLanjut), 60);
}

function lanjut() {
  if (jawabanSiswa[idxSoal] === undefined) return;
  suaraKlik();
  if (idxSoal < SOAL.length - 1) {
    idxSoal++;
    renderSoal();
  } else {
    renderHasil();
  }
}

function sebelumnya() {
  if (idxSoal === 0) return;
  suaraKlik();
  idxSoal--;
  renderSoal();
}

function gantiSuara() {
  suaraNyala = !suaraNyala;
  const btn = document.getElementById("btnSuara");
  btn.classList.toggle("is-muted", !suaraNyala);
  btn.innerHTML = `<i class="fa-solid ${suaraNyala ? "fa-volume-high" : "fa-volume-xmark"}"></i>`;
}

/* ==========================================================================
   7) LAYAR HASIL — nilai + rekap benar/salah tiap nomor
   ========================================================================== */
function renderHasil() {
  mode = "hasil";
  if (musikKuis) musikKuis.berhenti();
  jumlahBenar = SOAL.filter((s, i) => jawabanSiswa[i] === s.jawaban).length;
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
        <p class="sapa"><b>${esc(user.nama)}</b> menjawab benar <b>${jumlahBenar}</b> dan salah <b>${salah}</b> dari ${SOAL.length} soal.<br>${pesan}</p>
        <div class="rekap" aria-label="Rekap jawaban (ketuk nomor untuk melihat pembahasan)">
          ${SOAL.map((s, i) => {
            const benar = jawabanSiswa[i] === s.jawaban;
            return `<button class="${benar ? "is-benar" : "is-salah"}" data-i="${i}" title="Soal ${i + 1}: ${benar ? "benar" : "salah"}">${i + 1}<i class="fa-solid ${benar ? "fa-check" : "fa-xmark"}"></i></button>`;
          }).join("")}
        </div>
        <p class="status-kirim" id="statusKirim"></p>
        <div class="tombol-baris">
          <button class="comic-btn comic-btn-primary" id="btnBahas"><i class="fa-solid fa-magnifying-glass"></i> Lihat Pembahasan</button>
          <button class="comic-btn comic-btn-ghost" id="btnUlang"><i class="fa-solid fa-rotate-right"></i> Ulangi Kuis</button>
          <a class="comic-btn comic-btn-primary" href="game.html">Lanjut ke Game <i class="fa-solid fa-gamepad"></i></a>
        </div>
      </div>
    </div>`;
  document.getElementById("btnUlang").addEventListener("click", mulaiKuis);
  document.getElementById("btnBahas").addEventListener("click", () => { suaraKlik(); renderBahas(0); });
  elCard.querySelectorAll(".rekap button").forEach((btn) =>
    btn.addEventListener("click", () => { suaraKlik(); renderBahas(Number(btn.dataset.i)); })
  );

  suaraSelesai();
  if (nilai >= 70) tebarKonfeti();
  guruBilang(nilai >= 70 ? `Selamat, ${namaPanggilan}! Nilaimu ${nilai}! 🎉` : `Nilaimu ${nilai}. Ayo, belajar lagi! Kamu pasti bisa!`);

  simpanNilai(nilai, salah);
}

/** kembali ke layar hasil TANPA mengirim nilai lagi */
let hasilTersimpan = null;
function kembaliKeHasil() {
  if (!hasilTersimpan) return;
  mode = "hasil";
  elCard.replaceChildren(hasilTersimpan);
}

/* ==========================================================================
   7b) LAYAR PEMBAHASAN — benar/salah tiap soal ditunjukkan di sini
   ========================================================================== */
function renderBahas(i) {
  // simpan layar hasil (sekali saja) supaya bisa kembali tanpa kirim nilai ulang
  if (mode === "hasil") hasilTersimpan = elCard.firstElementChild;
  mode = "bahas";
  idxSoal = i;
  const s = SOAL[i];
  const dipilih = jawabanSiswa[i];
  const benar = dipilih === s.jawaban;
  const terakhir = i === SOAL.length - 1;

  elCard.innerHTML = `
    <div class="layar">
      <div class="kuis-head">
        <span class="kuis-nomor">Pembahasan ${i + 1}<small>/${SOAL.length}</small></span>
        <div class="kuis-bar"><span style="width:${((i + 1) / SOAL.length) * 100}%"></span></div>
        ${tombolSuaraHTML()}
      </div>

      <div class="kuis-body">
        ${isiSoalHTML(s)}

        <div class="kuis-umpan ${benar ? "is-benar" : "is-salah"}">
          <span class="umpan-ikon">${benar ? "🎉" : "💡"}</span>
          <p class="umpan-teks">
            <strong>${benar
              ? `Benar! Jawabanmu ${HURUF[dipilih]}.`
              : `Salah. Jawabanmu ${HURUF[dipilih]}, jawaban yang benar ${HURUF[s.jawaban]}.`}</strong>
            ${esc(s.penjelasan)}
          </p>
        </div>

        <div class="kuis-navigasi">
          ${i > 0 ? `<button class="comic-btn comic-btn-ghost" id="btnSebelumnya"><i class="fa-solid fa-arrow-left"></i> Sebelumnya</button>` : `<button class="comic-btn comic-btn-ghost" id="btnKeNilai"><i class="fa-solid fa-star"></i> Nilai</button>`}
          <button class="comic-btn comic-btn-primary" id="btnLanjut">
            ${terakhir ? 'Kembali ke Nilai <i class="fa-solid fa-star"></i>' : 'Berikutnya <i class="fa-solid fa-arrow-right"></i>'}
          </button>
        </div>
      </div>
    </div>`;

  // warnai pilihan: yang benar hijau, pilihan siswa yang salah merah, sisanya redup
  elCard.querySelectorAll(".opsi").forEach((btn, j) => {
    btn.disabled = true;
    if (j === s.jawaban) btn.classList.add("is-benar");
    else if (j === dipilih) btn.classList.add("is-salah");
    else btn.classList.add("is-redup");
  });

  document.getElementById("btnSuara").addEventListener("click", gantiSuara);
  document.getElementById("btnLanjut").addEventListener("click", () => {
    suaraKlik();
    terakhir ? kembaliKeHasil() : renderBahas(i + 1);
  });
  document.getElementById("btnSebelumnya")?.addEventListener("click", () => { suaraKlik(); renderBahas(i - 1); });
  document.getElementById("btnKeNilai")?.addEventListener("click", () => { suaraKlik(); kembaliKeHasil(); });

  if (benar) {
    suaraBenar();
    guruBilang(acak([
      `Soal ${i + 1} benar! Hebat, ${namaPanggilan}! 🎉`,
      "Tepat sekali! Kamu pandai mengenali majas! ⭐",
      "Bagus! Jawabanmu benar! 👏",
    ]));
  } else {
    suaraSalah();
    guruBilang(acak([
      `Soal ${i + 1} belum tepat. Tidak apa-apa, baca pembahasannya, ya! 💡`,
      "Yah, sedikit lagi! Coba baca pembahasannya.",
      "Belum benar, tetapi kamu sudah berani mencoba! 💪",
    ]), { poseAkhir: "bicara" });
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
   9) KEYBOARD: 1-4 / A-D = pilih jawaban, Enter = lanjut
   ========================================================================== */
document.addEventListener("keydown", (e) => {
  if (mode !== "soal") return; // cuma di layar soal
  const k = e.key.toLowerCase();
  const idx = ["1", "2", "3", "4"].indexOf(k) >= 0 ? Number(k) - 1 : HURUF.indexOf(k);
  if (idx >= 0) pilihJawaban(idx);
  else if (e.key === "Enter" && document.activeElement?.id !== "btnLanjut" && document.activeElement?.id !== "btnSebelumnya") lanjut();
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
