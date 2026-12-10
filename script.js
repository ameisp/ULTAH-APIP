/* =========================================================
   WEBSITE ULANG TAHUN - SCRIPT UTAMA (bersih & stabil)
   ---------------------------------------------------------
   Cara edit cepat:
   - Ubah teks/nama/PIN/nomor WA/foto/lagu di bagian CONFIG
   - Ubah daftar alasan di array ALASAN & ALASAN_NOTES
   - Ubah kartu story di array WRAPPED_CARDS
   ========================================================= */

// =========================================================
//  GANTI ISI WEBSITE DI SINI (PALING PENTING)
// =========================================================
const CONFIG = {
  // GANTI: nama pacar yang tampil besar di hero
  namaPacar: "HAPPY BIRTHDAY APIPIKU",
  // GANTI: umur yang tampil di bawah nama
  umur: 22,
  // GANTI: nama pengirim (tampil di bagian penutup)
  pengirim: "Amei",
  // GANTI: isi surat (pakai \n untuk baris baru, \n\n untuk paragraf baru)
  pesan: `Apipiii, selamat ulang tahun ya

hari ini hari spesialnya apip, dan amei bersyukur banget bisa ada di momen ini bareng apip. semoga di umur apip yang baru ini, apip selalu dikasih kesehatan, dimudahkan semua urusannya, dilancarkan rezekinya, dan dikelilingi sama orang2 yang sayang sama apip, termasuk amei

apip tau nggak, amei tuh seneng banget bisa kenal apip. dari awal kenal sampai sekarang, banyak banget hal kecil yang bikin amei makin sayang. cara apip ngomong, cara apip perhatian, cara apip sabar kalau amei lagi banyak maunya, semuanya amei inget

amei tau, amei bukan pacar yang paling gampang. kadang amei banyak overthinking, kadang amei suka ngambek karena hal sepele, kadang amei butuh diyakinin berkali2 kalau apip beneran sayang. tapi makasih ya, karena apip nggak pernah pergi. apip selalu berusaha ngertiin amei

di ulang tahun apip kali ini, amei cuma mau bilang, amei mau terus ada buat apip. mau nemenin apip pas seneng, pas capek, pas lagi banyak pikiran, semuanya. amei mau kita tumbuh bareng, saling dukung, dan saling jaga

semoga tahun ini jadi tahun yang baik buat apip, dan buat kita juga. semoga apa yang apip cita2 bisa pelan2 tercapai, dan semoga kita bisa terus sama2 ya

Selamat ulang tahun, apip. makasih ya udah jadi tempat pulangnya amei. iloveu, always`,
  // GANTI: lagu YouTube (pakai ID video). Contoh link: https://youtu.be/XXXXXXXXXXX -> ID = XXXXXXXXXXX
  // Lagu sekarang: https://youtu.be/y42AcCJ1Hps?si=klI_-Gx1c-hutil5
  youtubeVideoId: "y42AcCJ1Hps",
  youtubeStart: 0, // detik mulai (opsional)
  // =========================================================
  // GANTI: isi galeri foto kenangan
  // - Taruh file foto di folder project (contoh: assets/foto1.jpg) lalu sesuaikan src
  // - "caption" boleh dikosongkan ""
  // =========================================================
  foto: [
    { src: "foto1.jpg.jpeg", caption: "" },
    { src: "foto2.jpg.jpeg", caption: "" },
    { src: "foto3.jpg.jpeg", caption: "" },
    { src: "foto4.jpg.jpeg", caption: "" }
  ],
  // GANTI: teks di bawah galeri (opsional)
  galeriNote: "Momen-momen kecil yang selalu ingin aku simpan.",
  // GANTI: pengaturan mini game "Catch the Love"
  gameDuration: 30,           // GANTI: durasi game (detik)
  gameTargetScore: 120,       // GANTI: target skor menang
  // GANTI: isi hadiah setelah menang game
  hadiahTitle: "Kamu Menang, Sayang!",
  hadiahPesan: "Kamu resmi dapat satu 'Pelukan Panjang + Cokelat Favorit' dariku.",
  hadiahKupon: "KUPON: PELUKAN PANJANG + COKELAT",
  // GANTI: pesan yang muncul setelah lilin ditiup
  harapan: "Semoga semua harapanmu jadi nyata. Aku akan jadi bagian dari perjalanannya.",

  /* =========================================================
     PENGATURAN KEJUTAN RAHASIA (PIN UNLOCK)
     - Semua teks/isi kejutan rahasia bisa kamu ganti di sini
     - PIN bersifat "client-side" (bukan keamanan serius),
       tapi cukup untuk kejutan manis di website statis.
     ========================================================= */
  secretEnabled: true, // GANTI: true = tampilkan bagian ini, false = sembunyikan
  // GANTI: PIN rahasia (6 digit). Contoh: tanggal jadian format DDMMYY. JANGAN ditulis di teks halaman.
  secretPin: "310726",
  secretHint: "Petunjuk: Tanggal jadian kita (DDMMYY)", // GANTI: teks petunjuk yang tampil di halaman (jangan tulis PIN-nya)
  // GANTI: isi konten rahasia yang muncul setelah PIN benar
  secretTitle: "Pesan Rahasia Buat Kamu 🤍",
  secretMessage:
    "Kalau kamu berhasil buka ini, berarti kamu emang orang yang paling spesial.\n\nMakasih ya sudah hadir di hidup aku, dengan semua sabar, tawa, dan cara kamu bikin hari-hari aku terasa lebih ringan.\n\nAku sayang kamu, lebih dari yang bisa aku tulis di halaman ini.",
  secretImage: "", // GANTI: opsional. Contoh: "foto4.jpg.jpeg" (kosongkan "" kalau tidak pakai foto)
  secretCaption: "Satu foto kecil, tapi rasanya hangat banget.", // GANTI: caption foto rahasia (boleh kosong "")
  secretCoupon: "KUPON SPESIAL: 1x PELUK PANJANG + DATE PILIHAN KAMU", // GANTI: opsional kupon/teks hadiah (boleh kosong "")

  /* =========================================================
     PENGATURAN DIGITAL POSTCARD (BALASAN WHATSAPP)
     - Tombol akan membuka WhatsApp dengan pesan otomatis
     - Nomor tujuan format WA: kode negara + nomor (tanpa +, spasi, tanda -)
       Contoh: 085879151117 -> 6285879151117
     ========================================================= */
  // GANTI: nomor WhatsApp tujuan (format internasional tanpa +)
  waNumber: "6285879151117",
  // GANTI: pesan default kalau user belum isi pesan
  waDefaultMessage: "Haii Amei 🤍 Makasih ya buat kejutan ulang tahunnya, aku suka banget!"
};
// =========================================================

/* =====================
   DAFTAR ALASAN SAYANG (MUDAH DIEDIT)
   - Tambah alasan: copy 1 baris object { emoji, text } lalu paste di bawahnya
   - Hapus alasan: hapus baris object-nya
   - Emoji boleh diganti bebas (contoh: "💗", "🌸", "✨", "🥺")
   ===================== */
// GANTI: daftar alasan kenapa kamu sayang dia (boleh tambah/hapus item sesuka hati)
const ALASAN = [
  { emoji: "💗", text: "Kamu selalu berusaha ngertiin aku, bahkan di saat aku lagi susah dijelasin." },
  { emoji: "😊", text: "Cara kamu ngomong dan bercanda bisa bikin hariku yang capek jadi lebih ringan." },
  { emoji: "🌸", text: "Kamu sabar banget ngadepin aku yang kadang overthinking dan banyak maunya." },
  { emoji: "🏡", text: "Sama kamu, aku ngerasa punya tempat pulang yang nyaman dan tenang." },
  { emoji: "✨", text: "Hal-hal kecil dari kamu, yang mungkin kamu anggap biasa, selalu berarti buat aku." },
  { emoji: "🤗", text: "Kamu nggak cuma ada pas senang, tapi juga tetap tinggal pas lagi susah." },
  { emoji: "🤝", text: "Karena jadi diri kamu sendiri aja, kamu udah jadi alasan aku sayang setiap hari." }
];
// GANTI: catatan kecil hangat yang muncul bergantian di bawah kartu alasan
const ALASAN_NOTES = [
  "dan masih banyak alasan lain yang nggak cukup ditulis satu-satu.",
  "pelan-pelan, aku mau terus nambah alasannya tiap hari.",
  "makasih ya, sudah jadi kamu."
];
/* ===================== AKHIR DAFTAR ALASAN ===================== */

/* =====================
   WRAPPED MINI (STORY CARDS) - MUDAH DIEDIT
   - Tambah/hapus kartu: copy/paste 1 object di array WRAPPED_CARDS
   - Urutan kartu = urutan tampil
   - Field: { label, headline, description, quote, vibe }
   - "quote" dan "vibe" opsional (boleh "")
   ===================== */
// GANTI: isi kartu-kartu Wrapped Mini di sini
const WRAPPED_CARDS = [
  {
    // GANTI: label kecil di atas kartu
    label: "Momen Favorit",
    // GANTI: judul utama kartu
    headline: "Quality Time Kita",
    // GANTI: deskripsi utama kartu
    description: "Setiap momen sederhana bareng kamu selalu jadi bagian favorit dari hariku.",
    // GANTI: kutipan/quote kecil (opsional, boleh "")
    quote: "\"Bersamamu, hal kecil pun terasa spesial.\"",
    // GANTI: vibe singkat (opsional, boleh "")
    vibe: "Vibe: hangat & tenang"
  },
  {
    label: "Hal Random yang Kangenin",
    headline: "Ketawa Kecil Kamu",
    description: "Cara kamu ketawa, cerita random, dan ekspresi kecilmu itu hal-hal yang paling sering aku kangenin.",
    quote: "",
    vibe: "Vibe: gemas & nagih"
  },
  {
    label: "Kebiasaan Kita",
    headline: "Cerita Hal Kecil",
    description: "Ngobrol hal receh sampai hal serius, tapi tetap nyaman karena sama kamu.",
    quote: "\"Yang penting bareng kamu.\"",
    vibe: "Vibe: nyaman banget"
  },
  {
    label: "Doa Untuk Kamu",
    headline: "Semoga Selalu Bahagia",
    description: "Semoga kamu selalu sehat, dikelilingi hal baik, dan semua mimpi kamu pelan-pelan tercapai.",
    quote: "",
    vibe: "Vibe: tulus & penuh doa"
  }
];
/* ===================== AKHIR WRAPPED MINI ===================== */

// Shortcut selector
const $ = (s) => document.querySelector(s);

function isDirectImage(src) {
  if (!src) return false;
  // Support foto lokal (assets/...) + URL gambar langsung
  return /\.(jpe?g|png|webp|gif|avif|svg)(\?.*)?$/i.test(src) || src.startsWith("data:image/") || /^assets\//i.test(src);
}

// Konfeti (aman bila CDN gagal dimuat)
const pesta = (opt) => { try { if (window.confetti) confetti({ colors: ["#E5A928", "#F4C95D", "#D8A96A", "#FAF6F0", "#F1E7D8"], ...opt }); } catch (_) {} };

/* =====================
   MUSIK LATAR VIA YOUTUBE (IFrame API)
   - Browser memblokir autoplay bersuara tanpa interaksi user.
   - Fix: preload API + buat player lebih awal, lalu play sinkron saat gesture pertama.
   ===================== */
let ytPlayer = null;
let ytReady = false;
let musicStarted = false;
let musikMuted = false;
let ytApiPromise = null;
let musicUnlockBound = false;
let pendingPlay = false;

function loadYouTubeAPI() {
  if (window.YT && window.YT.Player) return Promise.resolve();
  if (ytApiPromise) return ytApiPromise;
  ytApiPromise = new Promise((resolve) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function () {
      if (typeof prev === "function") try { prev(); } catch (_) {}
      resolve();
    };
    const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    if (!existing) {
      const s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      s.async = true;
      document.head.appendChild(s);
    }
    // Kalau script sudah ada tapi callback belum kepanggil di konteks ini
    const poll = setInterval(() => {
      if (window.YT && window.YT.Player) { clearInterval(poll); resolve(); }
    }, 120);
    setTimeout(() => { clearInterval(poll); resolve(); }, 6000);
  });
  return ytApiPromise;
}

function initYTPlayer() {
  if (ytPlayer || !document.getElementById("ytPlayer") || !(window.YT && window.YT.Player)) return;
  try {
    ytPlayer = new YT.Player("ytPlayer", {
      width: "200",
      height: "200",
      videoId: CONFIG.youtubeVideoId,
      host: "https://www.youtube.com",
      playerVars: {
        autoplay: 0,
        controls: 0,
        disablekb: 1,
        fs: 0,
        iv_load_policy: 3,
        modestbranding: 1,
        rel: 0,
        playsinline: 1,
        loop: 1,
        playlist: CONFIG.youtubeVideoId,
        start: CONFIG.youtubeStart || 0,
        enablejsapi: 1,
        origin: (window.location.origin && window.location.origin !== "null") ? window.location.origin : undefined
      },
      events: {
        onReady: () => {
          ytReady = true;
          // Siapkan video agar siap diputar saat gesture berikutnya.
          try { ytPlayer.cueVideoById({ videoId: CONFIG.youtubeVideoId, startSeconds: CONFIG.youtubeStart || 0 }); } catch (_) {}
          // Jangan auto-play dari callback non-gesture. Tunggu klik/tap user.
          if (pendingPlay) {
            pendingPlay = false;
            const b = document.getElementById('muteBtn');
            if (b) { b.hidden = false; b.textContent = '♫'; b.title = 'Klik untuk putar musik'; b.onclick = () => playMusic(true); }
          }
        },
        onStateChange: (e) => {
          if (!e) return;
          if (e.data === 1) { // playing
            musicStarted = true;
            pendingPlay = false;
            const btn = document.getElementById("muteBtn");
            if (btn) { btn.hidden = false; btn.textContent = musikMuted ? "🔇" : "♫"; btn.title = musikMuted ? "Nyalakan musik" : "Bisukan musik"; btn.onclick = toggleMute; }
            if (window.__stopMusicUnlock) { try { window.__stopMusicUnlock(); } catch (_) {} }
          }
          if (e.data === 0) { // ended (fallback loop)
            try { ytPlayer.seekTo(CONFIG.youtubeStart || 0, true); ytPlayer.playVideo(); } catch (_) {}
          }
        },
        onError: (e) => {
          console.warn("YouTube player error", e ? e.data : e);
          musicStarted = false;
          pendingPlay = false;
          const btn = document.getElementById("muteBtn");
          if (btn) { btn.hidden = false; btn.textContent = "↻"; btn.title = "Coba putar musik lagi"; btn.onclick = () => playMusic(true); }
        }
      }
    });
  } catch (_) {
    musicStarted = false;
  }
}

function primeMusicPlayer() {
  // Preload API/player agar saat user klik pertama, play bisa langsung jalan.
  loadYouTubeAPI().then(() => { if (!ytPlayer) initYTPlayer(); });
}

function playMusic(force) {
  const btn = document.getElementById("muteBtn");
  if (btn) btn.onclick = toggleMute;

  // Jika sudah jalan, cukup pastikan play/unmute.
  if (musicStarted && ytPlayer && !force) {
    try { if (!musikMuted) ytPlayer.unMute(); ytPlayer.playVideo(); } catch (_) {}
    return;
  }

  // Penting: kalau player sudah ready, panggil playVideo() langsung (sinkron) di dalam gesture user.
  if (ytPlayer && ytReady) {
    try {
      musikMuted = false;
      ytPlayer.unMute();
      ytPlayer.setVolume(70);
      ytPlayer.playVideo();
      if (btn) { btn.hidden = false; btn.textContent = "♫"; }
      return;
    } catch (_) {
      // lanjut ke fallback di bawah
    }
  }

  // Player belum siap: preload + tandai pending, lalu coba lagi saat ready.
  pendingPlay = true;
  if (btn) { btn.hidden = false; btn.textContent = "…"; btn.title = "Memuat musik..."; }
  loadYouTubeAPI().then(() => {
    if (!ytPlayer) initYTPlayer();
    let tries = 0;
    const timer = setInterval(() => {
      tries++;
      if (ytPlayer && ytReady) {
        clearInterval(timer);
        // Player sudah siap, tapi jangan play dari timer (bukan user gesture).
        // Biarkan klik/tap berikutnya yang memicu play.
        if (pendingPlay) {
          pendingPlay = false;
          const b = document.getElementById('muteBtn');
          if (b) { b.hidden = false; b.textContent = '♫'; b.title = 'Klik untuk putar musik'; b.onclick = () => playMusic(true); }
        }
      } else if (tries > 30) {
        clearInterval(timer);
        pendingPlay = false;
        if (btn && (btn.textContent === "…" || !musicStarted)) { btn.textContent = "♫"; btn.title = "Klik untuk putar musik"; btn.onclick = () => playMusic(true); }
      }
    }, 200);
  });
}

function toggleMute() {
  const btn = document.getElementById("muteBtn");
  if (!ytPlayer || !ytReady) { playMusic(true); return; }
  if (btn && btn.textContent === "↻") { playMusic(true); return; }
  musikMuted = !musikMuted;
  if (musikMuted) {
    try { ytPlayer.mute(); } catch (_) {}
    if (btn) btn.textContent = "🔇";
  } else {
    try { ytPlayer.unMute(); ytPlayer.setVolume(70); ytPlayer.playVideo(); } catch (_) {}
    if (btn) btn.textContent = "♫";
  }
}

function bindMusicUnlock() {
  if (musicUnlockBound) return;
  musicUnlockBound = true;
  const unlock = (e) => {
    // Biarkan tombol mute menangani kliknya sendiri (biar bisa play/mute tanpa konflik)
    const t = e && e.target;
    if (t && t.closest && t.closest("#muteBtn")) return;
    playMusic();
  };
  // pointerdown/keydown = gesture valid untuk play di browser
  document.addEventListener("pointerdown", unlock, { capture: true });
  document.addEventListener("keydown", unlock, { capture: true });
  window.__stopMusicUnlock = () => {
    document.removeEventListener("pointerdown", unlock, { capture: true });
    document.removeEventListener("keydown", unlock, { capture: true });
  };
}

/* =====================
   INISIALISASI KONTEN
   ===================== */
function initContent() {
  const heroNama = $("#heroNama");
  const heroUmur = $("#heroUmur");
  const pengirim = $("#pengirim");
  const harapan = $("#harapan");
  if (heroNama) heroNama.textContent = CONFIG.namaPacar;
  if (heroUmur) heroUmur.textContent = "a million extra wishes to u.";
  if (pengirim) pengirim.textContent = `dengan cinta, ${CONFIG.pengirim} 🤍`;
  if (harapan) harapan.textContent = `“${CONFIG.harapan}”`;
  const noteEl = $("#galeriNote");
  if (noteEl && CONFIG.galeriNote) noteEl.textContent = CONFIG.galeriNote;
}

/* =====================
   AMPL0P BUKA + SURAT KETIK
   ===================== */
let suratSudahBuka = false;
function ketikTeks(el, teks) {
  let i = 0;
  el.classList.add("typing");
  (function tik() {
    if (i < teks.length) { el.textContent += teks.charAt(i++); setTimeout(tik, 24); }
    else { el.classList.remove("typing"); el.classList.add("done"); }
  })();
}

function initSurat() {
  const amplop = $("#amplop");
  if (!amplop) return;
  amplop.onclick = () => {
    if (suratSudahBuka) return;
    suratSudahBuka = true;
    amplop.classList.add("open");
    const petunjuk = $("#petunjuk");
    if (petunjuk) petunjuk.style.display = "none";
    const kartu = $("#kartu");
    if (!kartu) return;
    kartu.classList.add("show");
    kartu.innerHTML = `
      <div id="isiSurat" class="isi-surat"></div>
      <div class="ttd">
        <p class="kecil">Dengan sepenuh hati,</p>
        <p class="nama-ttd">${CONFIG.pengirim}</p>
      </div>`;
    setTimeout(() => {
      const isi = $("#isiSurat");
      if (isi) ketikTeks(isi, CONFIG.pesan);
    }, 700);
    pesta({ particleCount: 60, spread: 55, origin: { y: 0.6 }, scalar: 0.9 });
  };
}

/* =====================
   GALERI FOTO (polaroid)
   ===================== */
function initGaleri() {
  const grid = $("#grid");
  if (!grid) return;
  grid.innerHTML = "";
  const rotations = [-3, 2.5, -2, 3.5, -1.5, 2];
  (CONFIG.foto || []).forEach((item, idx) => {
    const fig = document.createElement("figure");
    fig.className = "polaroid reveal on";
    fig.style.setProperty("--rot", (rotations[idx % rotations.length]) + "deg");
    fig.style.animationDelay = (idx * 0.3) + "s";

    if (item.src && isDirectImage(item.src)) {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.caption ? `Foto: ${item.caption}` : `Kenangan ${idx + 1}`;
      img.loading = "lazy";
      img.onerror = () => {
        fig.innerHTML = "";
        fig.appendChild(placeholderFoto(idx));
        if (item.caption) fig.appendChild(captionEl(item.caption));
      };
      fig.appendChild(img);
    } else {
      fig.appendChild(placeholderFoto(idx));
    }

    if (item.caption) fig.appendChild(captionEl(item.caption));
    grid.appendChild(fig);
  });
}

function placeholderFoto(idx) {
  const ph = document.createElement("div");
  ph.className = "foto-placeholder";
  ph.innerHTML = `<span class="ph-icon">📷</span><span>Taruh foto ${idx + 1} di folder <b>assets/</b></span>`;
  return ph;
}
function captionEl(text) {
  const c = document.createElement("figcaption");
  c.className = "caption";
  c.textContent = text;
  return c;
}
/* =====================
   "ALASAN KECIL KENAPA AKU SAYANG KAMU"
   (kartu interaktif: berikutnya / acak / daftar semua)
   ===================== */
function initAlasan() {
  const card = $("#alasanCard");
  const emojiEl = $("#alasanEmoji");
  const textEl = $("#alasanText");
  const countEl = $("#alasanCount");
  const noteEl = $("#alasanNote");
  const nextBtn = $("#nextAlasanBtn");
  const shuffleBtn = $("#shuffleAlasanBtn");
  const toggleBtn = $("#toggleListBtn");
  const listEl = $("#alasanList");
  if (!card || !textEl || !Array.isArray(ALASAN) || ALASAN.length === 0) return;

  let index = 0;
  let noteIndex = 0;

  const pad = (n) => String(n).padStart(2, "0");
  const safeEmoji = (e) => (e && String(e).trim()) ? e : "💗";

  function renderList() {
    listEl.innerHTML = ALASAN.map((item, i) => `
      <li>
        <span class="alasan-item-no">${pad(i + 1)}</span>
        <span class="alasan-item-emoji">${safeEmoji(item.emoji)}</span>
        <span class="alasan-item-text">${item.text || ""}</span>
      </li>
    `).join("");
  }

  function updateNote() {
    if (!noteEl || !ALASAN_NOTES.length) return;
    noteEl.textContent = ALASAN_NOTES[noteIndex % ALASAN_NOTES.length];
  }

  function show(indexBaru, animate = true) {
    index = (indexBaru + ALASAN.length) % ALASAN.length;
    const item = ALASAN[index] || { emoji: "💗", text: "" };

    if (animate) {
      card.classList.remove("pop");
      // restart animation
      void card.offsetWidth;
      card.classList.add("pop");
    }

    emojiEl.textContent = safeEmoji(item.emoji);
    textEl.textContent = item.text || "";
    countEl.textContent = `${pad(index + 1)} / ${pad(ALASAN.length)}`;

    noteIndex = (noteIndex + 1) % Math.max(ALASAN_NOTES.length, 1);
    updateNote();
  }

  function next() {
    show(index + 1, true);
  }

  function shuffle() {
    if (ALASAN.length <= 1) { show(0, true); return; }
    let nextIndex = index;
    let guard = 0;
    while (nextIndex === index && guard < 12) {
      nextIndex = Math.floor(Math.random() * ALASAN.length);
      guard++;
    }
    show(nextIndex, true);
  }

  function toggleList() {
    const willOpen = listEl.hidden;
    listEl.hidden = !willOpen;
    toggleBtn.setAttribute("aria-expanded", String(willOpen));
    toggleBtn.textContent = willOpen ? "Sembunyikan daftar alasan" : "Lihat semua alasan";
  }

  nextBtn.addEventListener("click", next);
  shuffleBtn.addEventListener("click", shuffle);
  toggleBtn.addEventListener("click", toggleList);

  // Klik kartu juga bisa lanjut (biar interaktif)
  card.addEventListener("click", (e) => {
    if (e.target.closest("button")) return;
    next();
  });
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      next();
    }
  });

  renderList();
  // tampilkan alasan pertama
  noteIndex = -1;
  show(0, false);
  updateNote();
  // aksesibilitas kartu
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", "Buka alasan berikutnya");
}

/* =====================
   SECRET UNLOCK (PIN -> tampilkan konten rahasia)
   - PIN disimpan di CONFIG.secretPin (client-side)
   - Edit teks/konten di bagian CONFIG (secretTitle/secretMessage/dll)
   ===================== */
function initSecretUnlock() {
  const section = $("#secret");
  if (!section) return;
  if (!CONFIG.secretEnabled) { section.style.display = "none"; return; }

  const form = $("#secretForm");
  const input = $("#secretPin");
  const feedback = $("#secretFeedback");
  const hintEl = $("#secretHint");
  const content = $("#secretContent");
  const card = $("#vaultCard");
  const iconBody = $("#vaultIcon .vault-body");
  const label = $("#vaultLabel");
  const title = $("#secretTitle");
  const message = $("#secretMessage");
  const figure = $("#secretFigure");
  const image = $("#secretImage");
  const caption = $("#secretCaption");
  const coupon = $("#secretCoupon");
  if (!form || !input || !feedback || !content) return;

  // Isi konten rahasia dari CONFIG (mudah diedit)
  if (hintEl) hintEl.textContent = CONFIG.secretHint || "Petunjuk: Tanggal jadian kita (DDMMYY)";
  if (title) title.textContent = CONFIG.secretTitle || "Pesan Rahasia";
  if (message) message.textContent = CONFIG.secretMessage || "";

  if (CONFIG.secretImage && CONFIG.secretImage.trim()) {
    figure.hidden = false;
    image.src = CONFIG.secretImage;
    image.alt = CONFIG.secretTitle ? `Foto: ${CONFIG.secretTitle}` : "Foto rahasia";
    caption.textContent = CONFIG.secretCaption || "";
    caption.style.display = CONFIG.secretCaption ? "block" : "none";
    image.onerror = () => { figure.hidden = true; };
  } else {
    figure.hidden = true;
  }

  if (CONFIG.secretCoupon && CONFIG.secretCoupon.trim()) {
    coupon.hidden = false;
    coupon.textContent = CONFIG.secretCoupon;
  } else {
    coupon.hidden = true;
  }

  let unlocked = false;

  function showFeedback(msg, type = "") {
    feedback.textContent = msg;
    feedback.className = "secret-feedback kecil" + (type ? " " + type : "");
  }

  function shake() {
    input.classList.remove("shake");
    // restart animation
    void input.offsetWidth;
    input.classList.add("shake");
  }

  function unlock() {
    unlocked = true;
    card.classList.add("unlocked");
    if (label) label.textContent = "Terbuka!";
    if (iconBody) iconBody.textContent = "🔓";
    input.value = "";
    input.disabled = true;
    const btn = form.querySelector("button");
    if (btn) { btn.disabled = true; btn.textContent = "Sudah Terbuka"; }
    showFeedback("Yay! Kejutan rahasianya kebuka 🤍", "success");

    content.hidden = false;
    content.classList.add("show");

    // confetti kecil + scroll halus ke konten
    pesta({ particleCount: 90, spread: 75, origin: { y: 0.72 }, scalar: 0.95 });
    setTimeout(() => {
      content.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 180);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (unlocked) return;
    const val = (input.value || "").trim();

    if (!/^\d{6}$/.test(val)) {
      showFeedback("PIN-nya harus 6 angka yaa.", "error");
      shake();
      input.focus();
      return;
    }

    // Bandingkan sebagai string agar angka 0 di depan tetap aman
    if (val === String(CONFIG.secretPin || "")) {
      unlock();
    } else {
      showFeedback("PIN-nya belum tepat. Coba ingat-ingat lagi yaa 🤍", "error");
      shake();
      input.select();
    }
  });

  // UX: saat user mengetik ulang, bersihkan pesan error
  input.addEventListener("input", () => {
    if (unlocked) return;
    input.value = input.value.replace(/\D/g, "").slice(0, 6);
    if (feedback.classList.contains("error")) showFeedback("");
  });
}
/* =====================
   LILIN ULANG TAHUN (tiup via mikrofon + fallback klik)
   ===================== */
function initLilin() {
  const cake = $("#cake");
  const tiupBtn = $("#tiupBtn");
  const micBtn = $("#micBtn");
  const statusEl = $("#micStatus");
  const meterFill = $("#meterFill");
  const harapanEl = $("#harapan");
  if (!cake || !tiupBtn) return;

  let lilinPadam = false;
  let audioCtx = null;
  let analyser = null;
  let micStream = null;
  let blowRaf = null;
  let blowStart = null;
  let smoothing = 0;

  const BLOW_THRESHOLD = 42;    // GANTI: sensitivitas tiupan (lebih kecil = lebih sensitif)
  const BLOW_HOLD_MS = 500;     // GANTI: harus tiup stabil selama ini (ms)

  function padamkan(source = "klik") {
    if (lilinPadam) return;
    lilinPadam = true;
    cake.classList.add("out");
    tiupBtn.disabled = true;
    tiupBtn.textContent = "Lilin sudah ditiup";
    if (micBtn) {
      micBtn.disabled = true;
      micBtn.textContent = "Mikrofon selesai";
      micBtn.classList.remove("listening");
    }
    stopMic();
    if (harapanEl) {
      harapanEl.textContent = `“${CONFIG.harapan}”`;
      harapanEl.classList.add("show");
    }
    if (statusEl) statusEl.textContent = source === "mic" ? "Yeay! Lilinnya padam dari tiupanmu!" : "Yeay! Semoga harapannya terkabul.";
    pesta({ particleCount: 120, spread: 80, origin: { y: 0.65 } });
    setTimeout(() => pesta({ particleCount: 60, angle: 60, spread: 55, origin: { x: 0, y: 0.7 } }), 200);
    setTimeout(() => pesta({ particleCount: 60, angle: 120, spread: 55, origin: { x: 1, y: 0.7 } }), 350);
  }

  function stopMic() {
    if (blowRaf) cancelAnimationFrame(blowRaf);
    blowRaf = null;
    if (micStream) { micStream.getTracks().forEach(t => t.stop()); micStream = null; }
    if (audioCtx) { audioCtx.close().catch(() => {}); audioCtx = null; }
    analyser = null;
    if (meterFill) meterFill.style.width = "0%";
  }

  function updateMeter(level) {
    if (!meterFill) return;
    const pct = Math.max(0, Math.min(100, (level / 90) * 100));
    meterFill.style.width = pct + "%";
  }

  function listenBlow() {
    if (!analyser || lilinPadam) return;
    const data = new Uint8Array(analyser.fftSize);
    analyser.getByteTimeDomainData(data);
    // hitung RMS (kekuatan suara/tiupan)
    let sum = 0;
    for (let i = 0; i < data.length; i++) {
      const v = (data[i] - 128) / 128;
      sum += v * v;
    }
    const rms = Math.sqrt(sum / data.length);
    const level = rms * 180; // skala kasar untuk meter
    smoothing = (smoothing * 0.75) + (level * 0.25);
    updateMeter(smoothing);

    if (smoothing > BLOW_THRESHOLD) {
      if (!blowStart) blowStart = performance.now();
      if ((performance.now() - blowStart) >= BLOW_HOLD_MS) {
        padamkan("mic");
        return;
      }
      if (statusEl) statusEl.textContent = "Kedengaran! Terus tiup...";
    } else {
      blowStart = null;
      if (!lilinPadam && statusEl) statusEl.textContent = "Mikrofon aktif. Ayo tiup lilinnya!";
    }
    blowRaf = requestAnimationFrame(listenBlow);
  }

  async function startMic() {
    if (lilinPadam) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (statusEl) statusEl.textContent = "Browser ini tidak mendukung mikrofon. Pakai tombol 'Klik untuk Tiup' ya.";
      return;
    }
    try {
      if (micBtn) { micBtn.disabled = true; micBtn.textContent = "Minta izin mikrofon..."; }
      micStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: false } });
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const source = audioCtx.createMediaStreamSource(micStream);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 1024;
      source.connect(analyser);
      if (micBtn) { micBtn.disabled = false; micBtn.textContent = "Mikrofon aktif (klik untuk matikan)"; micBtn.classList.add("listening"); }
      if (statusEl) statusEl.textContent = "Mikrofon aktif. Ayo tiup lilinnya!";
      listenBlow();
    } catch (err) {
      stopMic();
      if (statusEl) statusEl.textContent = "Mikrofon tidak bisa diakses. Izinkan mikrofon atau pakai tombol 'Klik untuk Tiup'.";
      if (micBtn) { micBtn.disabled = false; micBtn.textContent = "Aktifkan Mikrofon & Tiup Lilin"; micBtn.classList.remove("listening"); }
    }
  }

  function toggleMic() {
    if (lilinPadam) return;
    if (micStream || audioCtx) {
      stopMic();
      if (micBtn) { micBtn.textContent = "Aktifkan Mikrofon & Tiup Lilin"; micBtn.classList.remove("listening"); }
      if (statusEl) statusEl.textContent = "Mikrofon dimatikan. Kamu bisa pakai tombol tiup.";
      return;
    }
    startMic();
  }

  tiupBtn.addEventListener("click", () => padamkan("klik"));
  if (micBtn) micBtn.addEventListener("click", toggleMic);
}
/* =====================
   MINI GAME: CATCH THE LOVE
   ===================== */
function initGame() {
  const canvas = $("#gameCanvas");
  const overlay = $("#gameOverlay");
  const scoreEl = $("#score");
  const timeEl = $("#timeLeft");
  const targetEl = $("#targetScore");
  const rewardCard = $("#rewardCard");
  const rewardLock = $("#rewardLock");
  const rewardInner = $("#rewardInner");
  const rewardTitle = $("#rewardTitle");
  const rewardMsg = $("#rewardMsg");
  const rewardCoupon = $("#rewardCoupon");
  const rewardNote = $("#rewardNote");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const DURATION = Math.max(10, Number(CONFIG.gameDuration) || 30);
  const TARGET = Math.max(10, Number(CONFIG.gameTargetScore) || 120);

  if (targetEl) targetEl.textContent = String(TARGET);
  if (timeEl) timeEl.textContent = String(DURATION);
  if (rewardTitle) rewardTitle.textContent = CONFIG.hadiahTitle || "Hadiah Spesial";
  if (rewardMsg) rewardMsg.textContent = CONFIG.hadiahPesan || "Kamu hebat!";
  if (rewardCoupon) rewardCoupon.textContent = CONFIG.hadiahKupon || "KUPON SPESIAL";

  const state = {
    running: false,
    ended: false,
    score: 0,
    timeLeft: DURATION,
    spawnAcc: 0,
    lastTs: 0,
    raf: 0,
    items: [],
    pops: [],
    pointerX: W / 2,
    keys: { left: false, right: false }
  };

  const player = { w: 92, h: 28, x: W / 2 - 46, y: H - 58, speed: 430 };

  function resetState() {
    state.running = false;
    state.ended = false;
    state.score = 0;
    state.timeLeft = DURATION;
    state.spawnAcc = 0;
    state.lastTs = 0;
    state.items = [];
    state.pops = [];
    state.pointerX = W / 2;
    player.x = W / 2 - player.w / 2;
    if (scoreEl) scoreEl.textContent = "0";
    if (timeEl) timeEl.textContent = String(DURATION);
    if (rewardNote) rewardNote.textContent = "Kumpulkan skor untuk membuka kado rahasia.";
  }

  function showOverlay(html, showBtn = true, btnText = "Mulai Main") {
    if (!overlay) return;
    overlay.innerHTML = `
      <div class="overlay-card">
        ${html}
        ${showBtn ? `<button id="startGameBtn" class="btn">${btnText}</button>` : ""}
      </div>`;
    overlay.classList.remove("hidden");
    const btn = overlay.querySelector("#startGameBtn");
    if (btn) btn.onclick = startGame;
  }

  function hideOverlay() { if (overlay) overlay.classList.add("hidden"); }

  const itemTypes = [
    { emoji: "💗", points: 10, weight: 38, size: 28, speed: [1.8, 2.8] },
    { emoji: "🧁", points: 15, weight: 24, size: 30, speed: [2.0, 3.0] },
    { emoji: "🎁", points: 25, weight: 18, size: 32, speed: [2.2, 3.3], special: true },
    { emoji: "🌸", points: 5,  weight: 14, size: 26, speed: [1.6, 2.5] },
    { emoji: "💔", points: -10, weight: 6, size: 28, speed: [2.4, 3.4], bad: true }
  ];
  const totalWeight = itemTypes.reduce((a, b) => a + b.weight, 0);

  function pickItemType() {
    let r = Math.random() * totalWeight;
    for (const t of itemTypes) { r -= t.weight; if (r <= 0) return t; }
    return itemTypes[0];
  }

  function spawnItem() {
    const t = pickItemType();
    const size = t.size + (Math.random() * 6 - 3);
    state.items.push({
      x: 24 + Math.random() * (W - 48),
      y: -30,
      vy: (t.speed[0] + Math.random() * (t.speed[1] - t.speed[0])) * (H / 420),
      vx: (Math.random() - 0.5) * 0.6,
      rot: (Math.random() - 0.5) * 0.5,
      vr: (Math.random() - 0.5) * 0.02,
      emoji: t.emoji,
      points: t.points,
      size,
      bad: !!t.bad,
      special: !!t.special
    });
  }

  function addPop(text, x, y, color) {
    state.pops.push({ text, x, y, life: 1, vy: -1.1, color });
  }

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function update(dt) {
    // gerak player via keyboard
    if (state.keys.left) player.x -= player.speed * dt;
    if (state.keys.right) player.x += player.speed * dt;
    // follow pointer (sentuh/mouse)
    if (!state.keys.left && !state.keys.right) {
      const targetX = state.pointerX - player.w / 2;
      player.x += (targetX - player.x) * Math.min(1, dt * 10);
    }
    player.x = clamp(player.x, 8, W - player.w - 8);

    // spawn
    state.spawnAcc += dt;
    const spawnEvery = 0.62;
    while (state.spawnAcc >= spawnEvery) {
      state.spawnAcc -= spawnEvery;
      spawnItem();
      if (Math.random() < 0.25) spawnItem();
    }

    // update items
    const basketTop = player.y - 4;
    for (let i = state.items.length - 1; i >= 0; i--) {
      const it = state.items[i];
      it.y += it.vy;
      it.x += it.vx;
      it.rot += it.vr;

      // pantul dinding sedikit
      if (it.x < 18 || it.x > W - 18) it.vx *= -1;

      const caughtY = it.y + it.size * 0.35 >= basketTop && it.y - it.size * 0.35 <= player.y + player.h;
      const caughtX = it.x >= player.x - 8 && it.x <= player.x + player.w + 8;

      if (caughtY && caughtX && it.y < H - 20) {
        state.score += it.points;
        if (scoreEl) scoreEl.textContent = String(state.score);
        addPop((it.points > 0 ? "+" : "") + it.points, it.x, player.y - 8, it.bad ? "#A65A3A" : (it.special ? "#D89A1E" : "#8A5A2B"));
        if (it.special) {
          pesta({ particleCount: 18, spread: 40, origin: { x: it.x / W, y: 0.78 }, scalar: 0.7 });
        }
        state.items.splice(i, 1);
        continue;
      }

      // jatuh lewat
      if (it.y > H + 50) state.items.splice(i, 1);
    }

    // pops
    for (let i = state.pops.length - 1; i >= 0; i--) {
      const p = state.pops[i];
      p.y += p.vy;
      p.life -= dt * 1.2;
      if (p.life <= 0) state.pops.splice(i, 1);
    }

    // timer
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      endGame();
    }
    if (timeEl) timeEl.textContent = String(Math.ceil(state.timeLeft));
  }

  function drawBackground() {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#FBF3E3");
    g.addColorStop(1, "#F1E4CC");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // awan lembut
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    [ [70,70,34], [170,95,24], [330,68,30], [410,120,22] ].forEach(([x,y,r]) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.arc(x + r*0.8, y + 4, r*0.7, 0, Math.PI * 2);
      ctx.arc(x - r*0.8, y + 6, r*0.65, 0, Math.PI * 2);
      ctx.fill();
    });

    // tanah
    ctx.fillStyle = "#EADBC6";
    ctx.fillRect(0, H - 28, W, 28);
    ctx.fillStyle = "#DCC7A8";
    ctx.fillRect(0, H - 28, W, 5);
  }

  function roundRect(ctx2, x, y, w, h, r) {
    const rr = Math.min(r, w/2, h/2);
    ctx2.beginPath();
    ctx2.moveTo(x+rr, y);
    ctx2.arcTo(x+w, y, x+w, y+h, rr);
    ctx2.arcTo(x+w, y+h, x, y+h, rr);
    ctx2.arcTo(x, y+h, x, y, rr);
    ctx2.arcTo(x, y, x+w, y, rr);
    ctx2.closePath();
  }

  function drawPlayer() {
    const x = player.x, y = player.y, w = player.w, h = player.h;
    // bayangan
    ctx.fillStyle = "rgba(138,106,74,0.18)";
    ctx.beginPath(); ctx.ellipse(x + w/2, y + h + 8, w*0.45, 7, 0, 0, Math.PI*2); ctx.fill();
    // keranjang
    ctx.fillStyle = "#D8B07A";
    roundRect(ctx, x, y, w, h, 8); ctx.fill();
    ctx.fillStyle = "#F0D9A8";
    roundRect(ctx, x + 4, y + 4, w - 8, h - 10, 6); ctx.fill();
    // handle
    ctx.strokeStyle = "#EED9A8";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x + w/2, y + 2, 16, Math.PI, 0);
    ctx.stroke();
    // hati kecil
    ctx.font = "16px 'Nunito', Arial, Helvetica, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("♥", x + w/2, y + h/2 + 1);
  }

  function drawItems() {
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (const it of state.items) {
      ctx.save();
      ctx.translate(it.x, it.y);
      ctx.rotate(it.rot);
      ctx.font = `${it.size}px 'Nunito', Arial, "Apple Color Emoji","Segoe UI Emoji"`;
      ctx.fillText(it.emoji, 0, 0);
      ctx.restore();
    }
  }

  function drawPops() {
    for (const p of state.pops) {
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.font = "bold 18px 'Nunito', Arial, Helvetica, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(p.text, p.x, p.y);
      ctx.globalAlpha = 1;
    }
  }

  function drawHUDHint() {
    if (state.running || state.ended) return;
    ctx.fillStyle = "rgba(122,98,80,0.82)";
    ctx.font = "16px 'Nunito', Arial, Helvetica, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Tekan Mulai Main", W/2, H/2 - 8);
  }

  function render() {
    ctx.clearRect(0, 0, W, H);
    drawBackground();
    drawItems();
    drawPlayer();
    drawPops();
    drawHUDHint();
  }

  function loop(ts) {
    if (!state.running) return;
    if (!state.lastTs) state.lastTs = ts;
    const dt = Math.min(0.033, (ts - state.lastTs) / 1000);
    state.lastTs = ts;
    update(dt);
    render();
    if (state.running) state.raf = requestAnimationFrame(loop);
  }

  function startGame() {
    resetState();
    state.running = true;
    hideOverlay();
    state.lastTs = 0;
    cancelAnimationFrame(state.raf);
    state.raf = requestAnimationFrame(loop);
  }

  function endGame() {
    state.running = false;
    state.ended = true;
    cancelAnimationFrame(state.raf);
    render();
    const win = state.score >= TARGET;
    if (win) unlockReward();
    const title = win ? "Yay! Kamu Menang!" : "Hampir Berhasil!";
    const msg = win
      ? `Skor kamu <b>${state.score}</b>. Kado rahasianya kebuka!`
      : `Skor kamu <b>${state.score}</b> dari target <b>${TARGET}</b>. Coba lagi yaa.`;
    showOverlay(`
      <p class="overlay-emoji">${win ? "🎉" : "🥺"}</p>
      <h3 id="overlayTitle">${title}</h3>
      <p class="kecil overlay-text">${msg}</p>
    `, true, win ? "Main Lagi" : "Coba Lagi");

    if (win) {
      pesta({ particleCount: 120, spread: 80, origin: { y: 0.65 } });
      setTimeout(() => pesta({ particleCount: 60, angle: 60, spread: 55, origin: { x: 0, y: 0.75 } }), 180);
      setTimeout(() => pesta({ particleCount: 60, angle: 120, spread: 55, origin: { x: 1, y: 0.75 } }), 320);
    }
  }

  function unlockReward() {
    if (!rewardCard) return;
    rewardCard.classList.remove("locked");
    rewardCard.classList.add("unlocked");
    if (rewardLock) rewardLock.style.display = "none";
    if (rewardInner) rewardInner.style.display = "block";
    if (rewardNote) rewardNote.textContent = "Screenshot kupon ini ya, lalu klaim ke aku 😄";
  }

  // Input: mouse
  canvas.addEventListener("mousemove", (e) => {
    const r = canvas.getBoundingClientRect();
    state.pointerX = ((e.clientX - r.left) / r.width) * W;
  });

  // Input: touch
  canvas.addEventListener("touchmove", (e) => {
    if (!e.touches[0]) return;
    const r = canvas.getBoundingClientRect();
    state.pointerX = ((e.touches[0].clientX - r.left) / r.width) * W;
    e.preventDefault();
  }, { passive: false });
  canvas.addEventListener("touchstart", (e) => {
    if (!e.touches[0]) return;
    const r = canvas.getBoundingClientRect();
    state.pointerX = ((e.touches[0].clientX - r.left) / r.width) * W;
  }, { passive: true });

  // Input: keyboard
  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") state.keys.left = true;
    if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") state.keys.right = true;
  });
  window.addEventListener("keyup", (e) => {
    if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") state.keys.left = false;
    if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") state.keys.right = false;
  });

  // Initial overlay
  resetState();
  showOverlay(`
    <p class="overlay-emoji">🎂</p>
    <h3 id="overlayTitle">Siap Main?</h3>
    <p class="kecil overlay-text">Tangkap yang manis-manis, hindari patah hati 💔</p>
    <p class="kecil overlay-target">Target skor: <b>${TARGET}</b> dalam <b>${DURATION}</b> detik</p>
  `, true, "Mulai Main");
  render();
}
/* =====================
   WRAPPED MINI (story cards)
   ===================== */
function initWrapped() {
  const cards = Array.isArray(WRAPPED_CARDS) ? WRAPPED_CARDS : [];
  const slide = $("#wrappedSlide");
  const progress = $("#wrappedProgress");
  const labelEl = $("#wrappedLabel");
  const headlineEl = $("#wrappedHeadline");
  const descEl = $("#wrappedDesc");
  const quoteEl = $("#wrappedQuote");
  const vibeEl = $("#wrappedVibe");
  const prevBtn = $("#wrappedPrev");
  const nextBtn = $("#wrappedNext");
  const counterEl = $("#wrappedCounter");
  const cardWrap = $("#wrappedCard");
  if (!slide || !progress || !labelEl || !headlineEl || !descEl || !prevBtn || !nextBtn || !counterEl || cards.length === 0) return;

  let idx = 0;
  let animating = false;

  function clampIndex(n) { return Math.max(0, Math.min(cards.length - 1, n)); }

  function renderDots() {
    progress.innerHTML = cards.map((_, i) => `
      <button type="button" class="wrapped-dot ${i === idx ? "active" : ""}" data-idx="${i}" aria-label="Buka kartu ${i + 1}" aria-current="${i === idx ? "true" : "false"}"></button>
    `).join("");
    progress.querySelectorAll(".wrapped-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        const nextIdx = Number(dot.getAttribute("data-idx"));
        if (!Number.isNaN(nextIdx)) goTo(nextIdx);
      });
    });
  }

  function applyCardContent(i) {
    const c = cards[i] || {};
    labelEl.textContent = c.label || `Kartu ${i + 1}`;
    headlineEl.textContent = c.headline || "";
    descEl.textContent = c.description || "";

    const quote = (c.quote || "").trim();
    const vibe = (c.vibe || "").trim();
    quoteEl.textContent = quote;
    quoteEl.hidden = !quote;
    vibeEl.textContent = vibe;
    vibeEl.hidden = !vibe;

    counterEl.textContent = `${i + 1} / ${cards.length}`;
    prevBtn.disabled = i === 0;
    nextBtn.disabled = i === cards.length - 1;
    prevBtn.style.opacity = i === 0 ? "0.55" : "";
    nextBtn.style.opacity = i === cards.length - 1 ? "0.55" : "";

    renderDots();
  }

  function goTo(nextIdx) {
    if (animating) return;
    const target = clampIndex(nextIdx);
    if (target === idx) return;
    animating = true;

    const dir = target > idx ? "left" : "right";
    slide.classList.remove("is-entering", "is-leaving-left", "is-leaving-right");
    slide.classList.add(dir === "left" ? "is-leaving-left" : "is-leaving-right");

    setTimeout(() => {
      idx = target;
      applyCardContent(idx);
      slide.classList.remove("is-leaving-left", "is-leaving-right");
      slide.classList.add("is-entering");
      // force reflow then clear entering class after animation frame
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          slide.classList.remove("is-entering");
          animating = false;
        });
      });
    }, 180);
  }

  prevBtn.addEventListener("click", () => goTo(idx - 1));
  nextBtn.addEventListener("click", () => goTo(idx + 1));

  // keyboard support saat fokus di area wrapped
  if (cardWrap) {
    cardWrap.tabIndex = 0;
    cardWrap.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); goTo(idx + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); goTo(idx - 1); }
    });
  }

  // swipe support (mobile)
  let touchStartX = 0;
  let touchStartY = 0;
  let touching = false;
  slide.addEventListener("touchstart", (e) => {
    if (!e.touches || !e.touches[0]) return;
    touching = true;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });
  slide.addEventListener("touchend", (e) => {
    if (!touching) return;
    touching = false;
    const t = (e.changedTouches && e.changedTouches[0]) ? e.changedTouches[0] : null;
    if (!t) return;
    const dx = t.clientX - touchStartX;
    const dy = t.clientY - touchStartY;
    if (Math.abs(dx) < 35 || Math.abs(dx) < Math.abs(dy)) return;
    if (dx < 0) goTo(idx + 1);
    else goTo(idx - 1);
  }, { passive: true });

  applyCardContent(0);
}

/* =====================
   DIGITAL POSTCARD -> WHATSAPP
   - Nomor WA ada di CONFIG.waNumber
   - Format link: https://wa.me/<nomor>?text=<encoded message>
   ===================== */
function initPostcard() {
  const textarea = $("#replyMessage");
  const sendBtn = $("#sendWaBtn");
  const feedback = $("#waFeedback");
  const chips = Array.from(document.querySelectorAll(".chip[data-msg]"));
  if (!textarea || !sendBtn) return;

  function setFeedback(msg, type = "") {
    if (!feedback) return;
    feedback.textContent = msg;
    feedback.className = "kecil postcard-feedback" + (type ? " " + type : "");
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      textarea.value = chip.getAttribute("data-msg") || "";
      textarea.focus();
      setFeedback("Pesan cepat dipilih. Kamu bisa edit dulu sebelum kirim ✨");
    });
  });

  textarea.addEventListener("input", () => {
    // kalau user mengetik manual, hilangkan status aktif chip
    const current = textarea.value.trim();
    chips.forEach(c => c.classList.toggle("active", (c.getAttribute("data-msg") || "").trim() === current));
    if (feedback && (feedback.classList.contains("error") || feedback.classList.contains("warn"))) setFeedback("");
  });

  sendBtn.addEventListener("click", () => {
    const number = String(CONFIG.waNumber || "").replace(/[^\d]/g, "");
    const message = (textarea.value || "").trim() || (CONFIG.waDefaultMessage || "Haii, makasih yaa 🤍");

    if (!number) {
      setFeedback("Nomor WhatsApp tujuan belum diisi di script.js (CONFIG.waNumber).", "error");
      return;
    }

    const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
    setFeedback("Membuka WhatsApp...", "ok");
    window.open(url, "_blank", "noopener");
  });
}
/* =====================
   FALLING HEARTS / BACKGROUND PARTICLES
   ===================== */
function initBgParticles() {
  const canvas = $("#bgParticles");
  if (!canvas) return;
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0, dpr = 1, particles = [], raf = null;
  const mouse = { x: -9999, y: -9999, active: false };

  function resize() {
    dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function makeParticle(randomY) {
    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : h + 20 + Math.random() * 80,
      r: 6 + Math.random() * 10,
      vy: -(0.2 + Math.random() * 0.45),
      vx: (Math.random() - 0.5) * 0.35,
      a: 0.18 + Math.random() * 0.35,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.01,
      // warm palette: honey, soft gold, brown, cream
      hue: ["#E5A928", "#F4C95D", "#D8A96A", "#F3DDAA"][Math.floor(Math.random() * 4)]
    };
  }

  function build() {
    const count = Math.max(18, Math.min(42, Math.floor(w / 28)));
    particles = Array.from({ length: count }, () => makeParticle(true));
  }

  function drawHeart(x, y, size, rot, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(size / 16, size / 16);
    ctx.beginPath();
    ctx.moveTo(0, -5);
    ctx.bezierCurveTo(-8, -14, -18, -2, 0, 12);
    ctx.bezierCurveTo(18, -2, 8, -14, 0, -5);
    ctx.closePath();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  function step() {
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;

      // interaksi mouse/touch: dorong lembut
      if (mouse.active) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        if (dist < 110) {
          const force = (110 - dist) / 110 * 0.8;
          p.x += (dx / dist) * force;
          p.y += (dy / dist) * force;
        }
      }

      if (p.y < -30 || p.x < -40 || p.x > w + 40) {
        Object.assign(p, makeParticle(false));
        p.y = h + 30;
      }

      drawHeart(p.x, p.y, p.r, p.rot, p.hue, p.a);
    }
    raf = requestAnimationFrame(step);
  }

  function onMove(x, y) { mouse.x = x; mouse.y = y; mouse.active = true; }
  window.addEventListener("mousemove", (e) => onMove(e.clientX, e.clientY));
  window.addEventListener("touchmove", (e) => {
    if (e.touches && e.touches[0]) onMove(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  window.addEventListener("mouseleave", () => { mouse.active = false; });
  window.addEventListener("touchend", () => { mouse.active = false; }, { passive: true });
  window.addEventListener("resize", () => { resize(); build(); });

  resize();
  build();

  if (reduce) {
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) drawHeart(p.x, p.y, p.r, p.rot, p.hue, p.a * 0.8);
    return;
  }
  raf = requestAnimationFrame(step);
}

/* =====================
   INIT
   ===================== */
document.addEventListener("DOMContentLoaded", () => {
  // Preload YouTube API/player agar klik pertama lebih mungkin langsung bunyi.
  primeMusicPlayer();

  // Musik mulai pada interaksi pertama user di mana saja (klik/tap/keyboard).
  // Catatan: browser tetap melarang autoplay bersuara tanpa interaksi user.
  bindMusicUnlock();

  const mulaiBtn = $("#mulaiBtn");
  if (mulaiBtn) {
    mulaiBtn.onclick = () => {
      playMusic(true);
      pesta({ particleCount: 90, spread: 70, origin: { y: 0.7 } });
      const surat = $("#surat");
      if (surat) surat.scrollIntoView({ behavior: "smooth" });
    };
  }

  const muteBtn = $("#muteBtn");
  if (muteBtn) muteBtn.onclick = toggleMute;

  initContent();
  initSurat();
  initGaleri();
  initAlasan();
  initSecretUnlock();
  initLilin();
  initGame();
  initWrapped();
  initPostcard();
  initBgParticles();
});
