const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const openBtn = document.getElementById("openBtn");
const backBtn = document.getElementById("backBtn");

// Musik undangan
const music = new Audio("Opick feat. Amanda - Alhamdulillah  Official Video - Aquarius Musikindo.mp3");
music.loop = true;
music.volume = 0.7;

function loadMap() {
  const frame = page2.querySelector("iframe[data-src]");

  if (frame && frame.dataset.loaded !== "1") {
    frame.src = frame.dataset.src;
    frame.dataset.loaded = "1";
  }
}

function showPage(page) {
  page1.classList.remove("active");
  page2.classList.remove("active");

  page.classList.add("active");
  page.scrollTop = 0;

  if (page === page2) {
    loadMap();
  }
}

// Saat "Buka Undangan" diklik
openBtn?.addEventListener("click", () => {
  showPage(page2);

  // Mulai musik setelah interaksi pengguna
  music.play().catch(() => {
    console.log("Musik belum dapat diputar.");
  });
});

backBtn?.addEventListener("click", () => {
  showPage(page1);
});