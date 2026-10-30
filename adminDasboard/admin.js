const API_URL = "http://localhost:3000/api";
const token = localStorage.getItem("adminToken");
const socket = typeof io !== "undefined" ? io("http://localhost:3000") : null;

// Inisialisasi Sinkronisasi Real-time
if (socket) {
  socket.on("update_berita", () => {
    const filter = document.getElementById("filterKategoriBerita")?.value || "";
    fetchBerita(filter);
  });
  socket.on("update_carousel", () => fetchCarouselControl());
  socket.on("update_dana", () => fetchDana());
  socket.on("update_buku", () => fetchBuku());
  socket.on("update_proker", () => fetchProker());
  socket.on("update_events", () => fetchEvents());
  socket.on("update_pengaduan", () => fetchPengaduan());
  socket.on("update_pengurus", () => fetchPengurus());
}

// Fungsi Logout
function logout() {
  localStorage.removeItem("adminToken");
  window.location.href = "login.html";
}

// Toast Notification System
function showToast(message, type = "success") {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `hmi-toast ${type === "error" ? "error" : ""}`;
  toast.innerHTML = `
    <span class="toast-icon">${type === "success" ? "Berhasil" : "Gagal"}</span>
    <span class="toast-msg">${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 500);
  }, 4000);
}

// ==========================
// PENGURUS
// ==========================
async function fetchPengurus() {
  try {
    const response = await fetch(`${API_URL}/pengurus`);
    const result = await response.json();
    const data = result.data || [];
    const container = document.getElementById("pengurusList");

    if (container) {
      container.innerHTML = "";
      data.forEach((p) => {
        const div = document.createElement("div");
        div.className =
          "d-flex justify-content-between align-items-center p-2 mb-1 border rounded bg-white text-dark";

        const info = document.createElement("span");
        info.textContent = `${p.id_order}. ${p.nama} (${p.jabatan} - Bidang: ${p.bidang})`;

        const btn = document.createElement("button");
        btn.className = "btn btn-sm btn-danger";
        btn.textContent = "Hapus";
        btn.onclick = () => deletePengurus(p.id);

        div.append(info, btn);
        container.appendChild(div);
      });
    }
  } catch (err) {
    console.error("Gagal fetch pengurus:", err);
  }
}

async function addPengurus(e) {
  e.preventDefault();
  const form = e.target;
  const formData = new FormData();

  formData.append("id", form.querySelector('[name="id"]').value);
  formData.append("nama", form.querySelector('[name="nama"]').value);
  formData.append("jabatan", form.querySelector('[name="jabatan"]').value);
  formData.append("bidang", form.querySelector('[name="bidang"]').value);
  formData.append("id_order", form.querySelector('[name="id_order"]').value);
  formData.append("sosmed", form.querySelector('[name="sosmed"]').value);
  formData.append("web", form.querySelector('[name="web"]').value);

  const fileInput = form.querySelector('[name="foto"]').files[0];
  if (fileInput) formData.append("foto", fileInput);

  try {
    const response = await fetch(`${API_URL}/pengurus`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });

    if (response.ok) {
      showToast("Data pengurus berhasil disimpan");
      e.target.reset();
      fetchPengurus();
    } else if (response.status === 403 || response.status === 401) {
      showToast("Sesi berakhir", "error");
      logout();
    } else {
      showToast("Gagal menyimpan pengurus", "error");
    }
  } catch (err) {
    showToast("Kesalahan jaringan", "error");
  }
}

async function deletePengurus(id) {
  if (!confirm("Hapus pengurus ini?")) return;
  try {
    const response = await fetch(
      `${API_URL}/pengurus/${encodeURIComponent(id)}`,
      {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      },
    );
    if (response.ok) {
      showToast("Pengurus berhasil dihapus");
      fetchPengurus();
    } else {
      showToast("Gagal menghapus pengurus", "error");
    }
  } catch (err) {
    showToast("Kesalahan jaringan", "error");
  }
}

// ==========================
// BERITA
// ==========================
async function addBerita(e) {
  e.preventDefault();
  const formData = new FormData();
  formData.append(
    "judul",
    document.querySelector("#addBeritaForm input[name='judul']").value,
  );
  formData.append(
    "konten",
    document.querySelector("#addBeritaForm textarea[name='konten']").value,
  );

  const bidangVal = document.getElementById("b_bidang").value;
  formData.append("bidang", bidangVal || "Umum");

  const fileInput = document.querySelector("#addBeritaForm input[type='file']")
    .files[0];
  if (fileInput) formData.append("gambar", fileInput);

  try {
    const response = await fetch(`${API_URL}/berita`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });

    if (response.ok) {
      showToast("Berita berhasil diupload");
      e.target.reset();
    } else {
      if (response.status === 403 || response.status === 401) {
        showToast("Sesi berakhir", "error");
        logout();
        return;
      }
      showToast(`Gagal mengupload berita`, "error");
    }
  } catch (err) {
    showToast("Kesalahan jaringan saat upload", "error");
  }
}

async function fetchBerita(bidang = "") {
  try {
    const container = document.getElementById("beritaControlList");
    const template = document.getElementById("tableRowTemplate");
    if (!container) return;
    container.innerHTML = '<tr><td colspan="3">Memuat...</td></tr>';

    let url = `${API_URL}/berita?limit=50`;
    if (bidang) url += `&bidang=${bidang}`;

    const response = await fetch(url);
    const result = await response.json();
    const data = result.data || [];

    container.innerHTML = "";
    data.forEach((b) => {
      const clone = template.content.cloneNode(true);
      clone.querySelector(".col-nama").textContent = b.judul;
      clone.querySelector(".col-info").textContent = b.bidang || "Umum";
      const btn = clone.querySelector(".btn-delete");
      btn.className = "btn btn-sm btn-danger btn-delete";
      btn.onclick = () => deleteBerita(b.id);
      container.appendChild(clone);
    });
    if (data.length === 0)
      container.innerHTML =
        '<tr><td colspan="3">Tidak ada berita ditemukan.</td></tr>';
  } catch (err) {
    console.error("Gagal fetch berita:", err);
  }
}

async function deleteBerita(id) {
  if (!confirm("Yakin ingin menghapus berita ini?")) return;
  const response = await fetch(`${API_URL}/berita/${encodeURIComponent(id)}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (response.ok) {
    showToast("Berita berhasil dihapus");
    fetchBerita();
  } else showToast("Gagal menghapus berita", "error");
}

// ==========================
// CAROUSEL
// ==========================
async function fetchCarouselControl() {
  const container = document.getElementById("carouselControlList");
  const template = document.getElementById("carouselItemTemplate");
  if (!container) return;
  try {
    const response = await fetch(`${API_URL}/carousel`);
    const data = await response.json();
    const list = Array.isArray(data) ? data : data.data || [];
    container.innerHTML = "";
    if (list.length > 0) {
      list.forEach((item) => {
        const clone = template.content.cloneNode(true);
        clone.querySelector(".slide-title").textContent =
          item.judul || "Tanpa Judul";
        const btn = clone.querySelector(".btn-delete-carousel");
        btn.onclick = () => deleteCarousel(item.id);
        container.appendChild(clone);
      });
    }
  } catch (err) {
    console.error("Gagal load carousel:", err);
  }
}

async function deleteCarousel(id) {
  if (!confirm("Hapus slide carousel ini?")) return;
  const response = await fetch(
    `${API_URL}/carousel/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    },
  );
  if (response.ok) {
    showToast("Slide berhasil dihapus");
    fetchCarouselControl();
  }
}

async function addCarousel(e) {
  e.preventDefault();
  const formData = new FormData();
  formData.append("judul", document.getElementById("c_judul").value);
  const fileInput = document.getElementById("c_gambar").files[0];
  if (fileInput) formData.append("gambar", fileInput);

  const response = await fetch(`${API_URL}/carousel`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });

  if (response.ok) {
    showToast("Slide carousel ditambahkan");
    e.target.reset();
  } else {
    showToast("Gagal menambah slide", "error");
  }
}

// ==========================
// PENGADUAN
// ==========================
async function fetchPengaduan() {
  try {
    const response = await fetch(`${API_URL}/pengaduan`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const result = await response.json();
    const data = Array.isArray(result.data) ? result.data : [];
    const container = document.getElementById("pengaduanList");
    const template = document.getElementById("pengaduanTemplate");

    container.innerHTML = "";
    data.forEach((ad) => {
      const clone = template.content.cloneNode(true);
      clone.querySelector(".subject").textContent = ad.subject;
      clone.querySelector(".identitas").textContent =
        `${ad.identitas} (${ad.nim})`;
      clone.querySelector(".description").textContent = ad.description;
      clone.querySelector(".timestamp").textContent = new Date(
        ad.created_at,
      ).toLocaleString();
      const btnDelete = clone.querySelector(".btn-delete-pengaduan");
      if (btnDelete) btnDelete.onclick = () => deletePengaduan(ad.id);
      container.appendChild(clone);
    });
  } catch (err) {
    console.error("Gagal fetch pengaduan:", err);
  }
}

async function deletePengaduan(id) {
  if (!confirm("Yakin ingin menghapus pengaduan ini?")) return;
  const response = await fetch(
    `${API_URL}/pengaduan/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    },
  );
  if (response.ok) {
    showToast("Pengaduan berhasil dihapus");
    fetchPengaduan();
  } else {
    showToast("Gagal menghapus pengaduan", "error");
  }
}

// ==========================
// DANA, BUKU, PROKER, EVENTS, STATS
// ==========================
async function fetchDana() {
  try {
    const response = await fetch(`${API_URL}/dana`);
    const result = await response.json();
    const data = result.data || [];
    const container = document.getElementById("danaList");
    if (container) {
      container.innerHTML = "";
      data.forEach((d) => {
        const div = document.createElement("div");
        div.className =
          "d-flex justify-content-between align-items-center p-2 mb-1 border rounded bg-white text-dark";
        const info = document.createElement("span");
        info.textContent = `${d.judul} - Rp${Number(d.amount || 0).toLocaleString("id-ID")}`;
        const btn = document.createElement("button");
        btn.className = "btn btn-sm btn-danger";
        btn.textContent = "Hapus";
        btn.onclick = () => deleteDana(d.id);
        div.append(info, btn);
        container.appendChild(div);
      });
    }
  } catch (err) {
    console.error("Gagal fetch dana:", err);
  }
}

async function addDana(e) {
  e.preventDefault();
  const form = e.target;
  const formData = new FormData();
  formData.append("judul", form.querySelector('[name="judul"]').value);
  formData.append("deskripsi", form.querySelector('[name="deskripsi"]').value);
  formData.append("amount", form.querySelector('[name="amount"]').value);
  const fileInput = form.querySelector('[name="file"]').files[0];
  if (fileInput) formData.append("file", fileInput);

  const response = await fetch(`${API_URL}/dana`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  if (response.ok) {
    showToast("Dana diupload");
    e.target.reset();
  }
}

async function deleteDana(id) {
  if (!confirm("Hapus dana?")) return;
  const res = await fetch(`${API_URL}/dana/${encodeURIComponent(id)}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (res.ok) {
    showToast("Dihapus");
    fetchDana();
  }
}

async function fetchBuku() {
  try {
    const response = await fetch(`${API_URL}/buku`);
    const result = await response.json();
    const data = result.data || [];
    const container = document.getElementById("bukuList");
    if (container) {
      container.innerHTML = "";
      data.forEach((b) => {
        const div = document.createElement("div");
        div.className =
          "d-flex justify-content-between align-items-center p-2 mb-1 border rounded bg-white text-dark";
        const info = document.createElement("span");
        info.textContent = `${b.judul} (${b.penulis})`;
        const btn = document.createElement("button");
        btn.className = "btn btn-sm btn-danger";
        btn.textContent = "Hapus";
        btn.onclick = () => deleteBuku(b.id);
        div.append(info, btn);
        container.appendChild(div);
      });
    }
  } catch (err) {
    console.error("Gagal fetch buku:", err);
  }
}

async function addBuku(e) {
  e.preventDefault();
  const form = e.target;
  const formData = new FormData();
  formData.append("judul", form.querySelector('[name="judul"]').value);
  formData.append("penulis", form.querySelector('[name="penulis"]').value);
  const fileInput = form.querySelector('[name="file"]').files[0];
  if (fileInput) formData.append("file", fileInput);

  const res = await fetch(`${API_URL}/buku`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  if (res.ok) {
    showToast("Buku diupload");
    e.target.reset();
  }
}
async function deleteBuku(id) {
  if (!confirm("Hapus?")) return;
  const res = await fetch(`${API_URL}/buku/${encodeURIComponent(id)}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (res.ok) {
    showToast("Dihapus");
    fetchBuku();
  }
}

async function fetchProker() {
  try {
    const response = await fetch(`${API_URL}/proker`);
    const result = await response.json();
    const data = result.data || [];
    const container = document.getElementById("prokerList");
    if (container) {
      container.innerHTML = "";
      data.forEach((p) => {
        const div = document.createElement("div");
        div.className =
          "d-flex justify-content-between align-items-center p-2 mb-1 border rounded bg-white text-dark";
        const info = document.createElement("span");
        info.textContent = `${p.nama_proker} [${p.departemen_id}]`;
        const btn = document.createElement("button");
        btn.className = "btn btn-sm btn-danger";
        btn.textContent = "Hapus";
        btn.onclick = () => deleteProker(p.id);
        div.append(info, btn);
        container.appendChild(div);
      });
    }
  } catch (err) {}
}

async function addProker(e) {
  e.preventDefault();
  const form = e.target;
  const formData = new FormData();
  formData.append(
    "nama_proker",
    form.querySelector('[name="nama_proker"]').value,
  );
  formData.append(
    "departemen_id",
    form.querySelector('[name="departemen_id"]').value,
  );
  formData.append("deskripsi", form.querySelector('[name="deskripsi"]').value);
  const fileInput = form.querySelector('[name="gambar"]').files[0];
  if (fileInput) formData.append("gambar", fileInput);

  const res = await fetch(`${API_URL}/proker`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  if (res.ok) {
    showToast("Proker diupload");
    e.target.reset();
  }
}

async function deleteProker(id) {
  if (!confirm("Hapus?")) return;
  const res = await fetch(`${API_URL}/proker/${encodeURIComponent(id)}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (res.ok) {
    showToast("Dihapus");
    fetchProker();
  }
}

async function fetchEvents() {
  const container = document.getElementById("eventList");
  const template = document.getElementById("eventTemplate");
  if (!container || !template) return;
  try {
    const response = await fetch(`${API_URL}/events`);
    const result = await response.json();
    const data = result.data || [];
    container.innerHTML = "";
    data.forEach((ev) => {
      const clone = template.content.cloneNode(true);
      clone.querySelector(".event-judul").textContent = ev.judul;
      clone.querySelector(".event-info").textContent = ev.lokasi;
      clone.querySelector(".event-tanggal").textContent = new Date(
        ev.tanggal,
      ).toLocaleDateString("id-ID");
      clone.querySelector(".btn-delete-event").onclick = () =>
        deleteEvent(ev.id);
      container.appendChild(clone);
    });
  } catch (err) {}
}

async function addEvent(e) {
  e.preventDefault();
  const form = e.target;
  const formData = new FormData();
  formData.append("judul", form.querySelector('[name="judul"]').value);
  formData.append("deskripsi", form.querySelector('[name="deskripsi"]').value);
  formData.append("tanggal", form.querySelector('[name="tanggal"]').value);
  formData.append("lokasi", form.querySelector('[name="lokasi"]').value);
  const fileInput = form.querySelector('[name="gambar"]').files[0];
  if (fileInput) formData.append("gambar", fileInput);

  const res = await fetch(`${API_URL}/events`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  if (res.ok) {
    showToast("Event ditambahkan");
    e.target.reset();
  }
}

async function deleteEvent(id) {
  if (!confirm("Hapus?")) return;
  const res = await fetch(`${API_URL}/events/${encodeURIComponent(id)}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (res.ok) {
    showToast("Dihapus");
    fetchEvents();
  }
}

document
  .getElementById("updateGrowthForm")
  ?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = {
      bulan: document.getElementById("g_bulan").value,
      jumlah: document.getElementById("g_jumlah").value,
    };
    const res = await fetch(`${API_URL}/stats/growth`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      showToast("Statistik diperbarui!");
      e.target.reset();
    }
  });

// Load Data Awal
window.onload = async () => {
  if (document.getElementById("addPengurusForm"))
    document.getElementById("addPengurusForm").onsubmit = addPengurus;
  if (document.getElementById("addBeritaForm"))
    document.getElementById("addBeritaForm").onsubmit = addBerita;
  if (document.getElementById("addCarouselForm"))
    document.getElementById("addCarouselForm").onsubmit = addCarousel;
  if (document.getElementById("addDanaForm"))
    document.getElementById("addDanaForm").onsubmit = addDana;
  if (document.getElementById("addBukuForm"))
    document.getElementById("addBukuForm").onsubmit = addBuku;
  if (document.getElementById("addProkerForm"))
    document.getElementById("addProkerForm").onsubmit = addProker;
  if (document.getElementById("addEventForm"))
    document.getElementById("addEventForm").onsubmit = addEvent;

  fetchPengurus();
  fetchPengaduan();
  fetchBerita();
  fetchCarouselControl();
  fetchDana();
  fetchBuku();
  fetchProker();
  fetchEvents();
};

document
  .getElementById("filterKategoriBerita")
  ?.addEventListener("change", (e) => {
    fetchBerita(e.target.value);
  });
