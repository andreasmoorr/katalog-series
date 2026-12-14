// ========== KONFIGURASI ==========
const API_URL = "https://api.tvmaze.com";
const GAMBAR_KOSONG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='210' height='295'><rect width='100%' height='100%' fill='%23333'/><text x='50%' y='50%' fill='%23aaa' font-size='16' text-anchor='middle'>No Image</text></svg>";

// ========== AMBIL ELEMEN ==========
const formCari = document.getElementById("form-cari");
const inputCari = document.getElementById("input-cari");
const daftarEl = document.getElementById("daftar");
const statusEl = document.getElementById("status");
const judulEl = document.getElementById("judul-daftar");

// ========== FETCH DATA ==========
async function ambilData(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error("Gagal mengambil data");
  return response.json();
}

// ========== LOAD TOP SERIES ==========
async function loadTop() {
  statusEl.textContent = "Loading...";
  daftarEl.innerHTML = "";

  try {
    const data = await ambilData(`${API_URL}/shows?page=0`);
    const top = data
      .filter((s) => s.rating.average)
      .sort((a, b) => b.rating.average - a.rating.average)
      .slice(0, 12);
    tampilkanDaftar(top);
  } catch (error) {
    statusEl.textContent = "Terjadi error: " + error.message;
  }
}

// ========== CARI SERIES ==========
async function cariSeries(keyword) {
  statusEl.textContent = "Loading...";
  daftarEl.innerHTML = "";

  try {
    const data = await ambilData(
      `${API_URL}/search/shows?q=${encodeURIComponent(keyword)}`
    );
    // hasil search berbentuk [{ score, show }], jadi ambil .show-nya
    tampilkanDaftar(data.map((item) => item.show).slice(0, 12));
  } catch (error) {
    statusEl.textContent = "Terjadi error: " + error.message;
  }
}

// ========== TAMPILKAN DAFTAR ==========
function tampilkanDaftar(daftarSeries) {
  if (daftarSeries.length === 0) {
    statusEl.textContent = "Series tidak ditemukan.";
    return;
  }

  statusEl.textContent = "";

  daftarEl.innerHTML = daftarSeries
    .map(
      (show) => `
      <a class="card" href="detail.html?id=${show.id}">
        <img src="${show.image ? show.image.medium : GAMBAR_KOSONG}" alt="${show.name}">
        <div class="card-info">
          <h3>${show.name}</h3>
          <p>⭐ ${show.rating.average ?? "-"}</p>
        </div>
      </a>`
    )
    .join("");
}

// ========== EVENT PENCARIAN ==========
formCari.addEventListener("submit", (e) => {
  e.preventDefault();
  const keyword = inputCari.value.trim();

  if (keyword === "") {
    judulEl.textContent = "Top Series";
    loadTop();
  } else {
    judulEl.textContent = `Hasil pencarian: "${keyword}"`;
    cariSeries(keyword);
  }
});

// ========== LOAD AWAL ==========
judulEl.textContent = "Top Series";
loadTop();