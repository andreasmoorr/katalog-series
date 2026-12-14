// ========== KONFIGURASI ==========
const API_URL = "https://api.tvmaze.com";
const GAMBAR_KOSONG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='210' height='295'><rect width='100%' height='100%' fill='%23333'/><text x='50%' y='50%' fill='%23aaa' font-size='16' text-anchor='middle'>No Image</text></svg>";

// ========== AMBIL ELEMEN & ID ==========
const detailEl = document.getElementById("detail");
const statusEl = document.getElementById("status");
const id = new URLSearchParams(window.location.search).get("id");

// ========== FETCH DETAIL ==========
async function ambilDetail() {
  if (!id) {
    statusEl.textContent = "ID series tidak ditemukan.";
    return;
  }

  statusEl.textContent = "Loading...";

  try {
    const response = await fetch(`${API_URL}/shows/${id}`);
    if (!response.ok) throw new Error("Gagal mengambil data");

    const show = await response.json();
    tampilkanDetail(show);
  } catch (error) {
    statusEl.textContent = "Terjadi error: " + error.message;
  }
}

// ========== TAMPILKAN DETAIL ==========
function tampilkanDetail(show) {
  statusEl.textContent = "";
  document.title = show.name;

  const genre = show.genres.join(", ") || "-";
  const tahun = show.premiered ? show.premiered.slice(0, 4) : "-";

  detailEl.innerHTML = `
    <div class="detail-box">
      <img src="${show.image ? show.image.original : GAMBAR_KOSONG}" alt="${show.name}">
      <div class="detail-info">
        <h2>${show.name}</h2>
        <p><b>Rating:</b> ⭐ ${show.rating.average ?? "-"}</p>
        <p><b>Status:</b> ${show.status}</p>
        <p><b>Tahun:</b> ${tahun}</p>
        <p><b>Bahasa:</b> ${show.language ?? "-"}</p>
        <p><b>Genre:</b> ${genre}</p>
        <h3>Sinopsis</h3>
        ${show.summary ?? "<p>Belum ada sinopsis.</p>"}
      </div>
    </div>`;
}

// ========== LOAD AWAL ==========
ambilDetail();