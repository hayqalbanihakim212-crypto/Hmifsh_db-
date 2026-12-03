const API_URL = "http://localhost:3000/api";
const socket = typeof io !== "undefined" ? io("http://localhost:3000") : null;

const FIELD_STORIES = {
  AK: {
    title: "Administrasi & Kesekretariatan",
    kicker: "Menjaga irama organisasi",
    description: "Merawat komunikasi, menyusun arsip, dan memastikan organisasi tetap berjalan dengan tertib.",
    image: "bidangAK.png",
    anchor: "ak",
  },
  KP: {
    title: "Keuangan & Perlengkapan",
    kicker: "Mengelola dengan amanah",
    description: "Menjaga sumber daya dengan terbuka agar setiap rencana memiliki bekal untuk menjadi kerja nyata.",
    image: "bidangKP.png",
    anchor: "kp",
  },
  PPPA: {
    title: "Penelitian & Pembinaan Anggota",
    kicker: "Membuka ruang pertumbuhan",
    description: "Mengolah rasa ingin tahu menjadi pengetahuan dan menemani kader bertumbuh lewat proses belajar.",
    image: "bidangPPA.png",
    anchor: "pppa",
  },
  PTKP: {
    title: "Perguruan Tinggi, Kemahasiswaan & Pemuda",
    kicker: "Hadir di tengah masyarakat",
    description: "Menghubungkan kehidupan kampus dengan persoalan sekitar dan mengajak mahasiswa mengambil peran.",
    image: "bidangPkP.png",
    anchor: "ptkp",
  },
  KPP: {
    title: "Kewirausahaan & Pengembangan Profesi",
    kicker: "Mengubah gagasan jadi karya",
    description: "Menumbuhkan kemandirian, mengasah keterampilan, dan merintis peluang untuk berkarya.",
    image: "bidangKpp.png",
    anchor: "kpp",
  },
  PP: {
    title: "Pemberdayaan Perempuan",
    kicker: "Menguatkan sesama",
    description: "Menciptakan ruang setara untuk saling menguatkan, menyuarakan pengalaman, dan berkembang bersama.",
    image: "bidangPp.png",
    anchor: "pp",
  },
};

function enhancePublicNavbar() {
  const navbars = [...document.querySelectorAll(".navbar-hmi")];
  const existingHeader = document.querySelector(".journey-header");
  if (!navbars.length && !existingHeader) return;

  const isDepartmentPage = window.location.pathname.includes("/programKerja/");
  const homeUrl = isDepartmentPage ? "../src/index.html" : "index.html";
  const pageUrl = (page) => isDepartmentPage ? `../src/${page}` : page;
  const header = existingHeader || document.createElement("header");
  header.className = "journey-header";

  let brand = header.querySelector(".journey-brand");
  if (!brand) {
    brand = document.createElement("a");
    brand.className = "journey-brand";
    brand.href = `${homeUrl}#top`;
    brand.setAttribute("aria-label", "Beranda HMI FSH UINSU");
    const logo = document.createElement("img");
    logo.src = "../strukturan.png/HMIKOHATIlogo.png";
    logo.alt = "";
    const brandText = document.createElement("span");
    brandText.innerHTML = "HMI FSH <b>UINSU</b>";
    brand.append(logo, brandText);
  }

  let toggle = header.querySelector(".site-nav-toggle");
  if (!toggle) {
    toggle = document.createElement("button");
    toggle.className = "site-nav-toggle";
    toggle.id = "siteNavToggle";
    toggle.type = "button";
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", "siteMenu");
    toggle.setAttribute("aria-label", "Buka menu utama");
    toggle.innerHTML = '<span class="home-menu-mark" aria-hidden="true"></span>';
  }

  const menu = header.querySelector(".site-menu") || document.createElement("nav");
  menu.className = "site-menu";
  menu.id = "siteMenu";
  menu.setAttribute("aria-label", "Navigasi utama");
  menu.replaceChildren();
  const menuGroups = [
    {
      title: "Komisariat",
      links: [
        ["Beranda", `${homeUrl}#top`],
        ["Profil", pageUrl("profile.html")],
        ["Sejarah", pageUrl("history.html")],
        ["Struktur pengurus", pageUrl("structure.html")],
        ["Daftar Ketua Umum", pageUrl("structure.html#ketua-umum")],
        ["MPK PK HMI FSH UINSU MEDAN", pageUrl("mpk.html")],
      ],
    },
    {
      title: "Bidang",
      links: [
        ["Penelitian & Pembinaan Anggota", `${homeUrl}#chapter-pppa`],
        ["Perguruan Tinggi, Kemahasiswaan & Pemuda", `${homeUrl}#chapter-ptkp`],
        ["Kewirausahaan & Pengembangan Profesi", `${homeUrl}#chapter-kpp`],
        ["Pemberdayaan Perempuan", `${homeUrl}#chapter-pp`],
        ["Administrasi & Kesekretariatan", `${homeUrl}#chapter-ak`],
        ["Keuangan & Perlengkapan", `${homeUrl}#chapter-kp`],
      ],
    },
    {
      title: "Informasi & layanan",
      links: [
        ["Berita", `${homeUrl}#berita`],
        ["Kegiatan", `${homeUrl}#events`],
        ["Program kerja", `${homeUrl}#proker`],
        ["Perpustakaan", `${homeUrl}#perpustakaan`],
        ["Pusat pengaduan", pageUrl("help.html")],
        ["Kontak", pageUrl("contact.html")],
      ],
    },
  ];

  const menuInner = document.createElement("div");
  menuInner.className = "site-menu-inner";
  const menuIntro = document.createElement("div");
  menuIntro.className = "site-menu-intro";
  menuIntro.innerHTML = '<p class="site-menu-kicker">Navigasi utama</p><h2>Jelajahi<br>HMI FSH.</h2><p>Kenali komisariat, bidang, program, dan ruang untuk ikut bergerak bersama.</p><span class="site-menu-edition">UINSU · MEDAN</span>';
  const menuGroupContainer = document.createElement("div");
  menuGroupContainer.className = "site-menu-groups";

  menuGroups.forEach(({ title, links }, groupIndex) => {
    const group = document.createElement("section");
    const heading = document.createElement("h3");
    const headingId = `siteMenuGroup${groupIndex + 1}`;
    group.className = "site-menu-group";
    group.setAttribute("aria-labelledby", headingId);
    heading.id = headingId;
    heading.textContent = title;
    group.append(heading);
    links.forEach(([label, href]) => {
      const link = document.createElement("a");
      link.href = href;
      link.textContent = label;
      group.append(link);
    });
    menuGroupContainer.append(group);
  });

  menuInner.append(menuIntro, menuGroupContainer);
  menu.append(menuInner);

  header.append(brand, toggle, menu);
  if (navbars.length) navbars[0].replaceWith(header);
  navbars.slice(1).forEach((navbar) => navbar.remove());
  document.querySelectorAll(".navbar-toggler, .navbar-collapse, #navbarLinks").forEach((orphan) => orphan.remove());
}

function initJourneyExperience() {
  enhancePublicNavbar();
  const isHome = document.body.classList.contains("indexHome");
  const category = getCategoryFromPage();
  const main = document.querySelector("main.container");

  if (!isHome && category && main && !main.querySelector(".field-story")) {
    const story = FIELD_STORIES[category];
    if (story) {
      const section = document.createElement("section");
      const darkField = ["KP", "PTKP", "PP"].includes(category);
      section.className = `field-story ${darkField ? "field-story-dark" : "field-story-green"}`;
      section.setAttribute("aria-labelledby", "fieldStoryTitle");

      const copy = document.createElement("div");
      copy.className = "field-story-copy";
      const kicker = document.createElement("p");
      kicker.className = "chapter-kicker";
      kicker.textContent = story.kicker;
      const title = document.createElement("h1");
      title.id = "fieldStoryTitle";
      title.textContent = story.title;
      const description = document.createElement("p");
      description.textContent = story.description;
      const link = document.createElement("a");
      link.className = "chapter-link";
      link.href = `../src/index.html#chapter-${story.anchor}`;
      link.textContent = "Kembali ke perjalanan";
      copy.append(kicker, title, description, link);

      const art = document.createElement("figure");
      art.className = "field-story-art";
      const image = document.createElement("img");
      image.src = `../strukturan.png/${story.image}`;
      image.alt = `Kader bidang ${story.title} HMI FSH UINSU`;
      image.dataset.parallax = "0.04";
      art.append(image);

      section.append(copy, art);
      main.querySelector("#carouselExample")?.remove();
      document.body.insertBefore(section, main);
      document.body.classList.add("journey-page");
    }
  }

  const siteNavToggle = document.getElementById("siteNavToggle");
  const siteMenu = document.getElementById("siteMenu");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (reducedMotion.matches) document.documentElement.classList.add("reduced-motion");

  const updateHeaderState = () => {
    document.querySelector(".journey-header")?.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", updateHeaderState, { passive: true });
  updateHeaderState();

  siteNavToggle?.addEventListener("click", () => {
    const isExpanded = siteNavToggle.getAttribute("aria-expanded") === "true";
    siteNavToggle.setAttribute("aria-expanded", String(!isExpanded));
    siteNavToggle.setAttribute("aria-label", isExpanded ? "Buka menu utama" : "Tutup menu utama");
    siteMenu?.classList.toggle("is-open", !isExpanded);
  });

  siteMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", (event) => {
      siteMenu.classList.remove("is-open");
      siteNavToggle?.setAttribute("aria-expanded", "false");
      siteNavToggle?.setAttribute("aria-label", "Buka menu utama");

      const target = link.hash ? document.querySelector(link.hash) : null;
      const informationDrawer = target?.closest(".information-drawer");
      if (informationDrawer && !informationDrawer.open) {
        event.preventDefault();
        informationDrawer.open = true;
        history.replaceState(null, "", link.hash);
        requestAnimationFrame(() => target.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" }));
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && siteMenu?.classList.contains("is-open")) {
      siteMenu.classList.remove("is-open");
      siteNavToggle?.setAttribute("aria-expanded", "false");
      siteNavToggle?.setAttribute("aria-label", "Buka menu utama");
      siteNavToggle?.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      !(event.target instanceof Node) ||
      siteMenu?.contains(event.target) ||
      siteNavToggle?.contains(event.target)
    ) return;

    siteMenu?.classList.remove("is-open");
    siteNavToggle?.setAttribute("aria-expanded", "false");
    siteNavToggle?.setAttribute("aria-label", "Buka menu utama");
  });

  if (!document.body.classList.contains("journey-page")) return;

  const chapters = [...document.querySelectorAll(".story-chapter")];
  const chapterLinks = [...document.querySelectorAll("[data-story-link]")];
  const progressBar = document.getElementById("progressBar");
  let parallaxFrame = 0;

  const setActiveChapter = (chapterId) => {
    chapterLinks.forEach((link) => {
      if (link.hash === `#chapter-${chapterId}`) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };

  if ("IntersectionObserver" in window && chapters.length) {
    const chapterObserver = new IntersectionObserver(
      (entries) => {
        const visibleChapter = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visibleChapter) setActiveChapter(visibleChapter.target.dataset.chapter);
      },
      { rootMargin: "-35% 0px -35% 0px", threshold: [0.1, 0.35, 0.6] },
    );
    chapters.forEach((chapter) => chapterObserver.observe(chapter));
  }

  const updateScrollEffects = () => {
    if (progressBar) {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
      progressBar.style.width = `${Math.min(100, Math.max(0, progress * 100))}%`;
    }

    if (!reducedMotion.matches) {
      const viewportCenter = window.innerHeight / 2;
      document.querySelectorAll("[data-parallax]").forEach((layer) => {
        const parent = layer.closest("section, figure");
        if (!parent) return;
        const rect = parent.getBoundingClientRect();
        const distanceFromCenter = rect.top + rect.height / 2 - viewportCenter;
        const depth = Number(layer.dataset.parallax) || 0;
        layer.style.transform = `translate3d(0, ${distanceFromCenter * -depth}px, 0)`;
      });
    }
    parallaxFrame = 0;
  };

  window.addEventListener("scroll", () => {
    if (!parallaxFrame) parallaxFrame = window.requestAnimationFrame(updateScrollEffects);
  }, { passive: true });
  window.addEventListener("resize", updateScrollEffects);
  updateScrollEffects();
}

// Logika Real-time: Refresh data tanpa reload halaman
if (socket) {
  socket.on("update_proker", () => {
    const category = getCategoryFromPage();
    loadProker(category);
  });
  socket.on("update_berita", () => {
    const container = document.getElementById("beritaContainer");
    if (container) {
      currentBeritaPage = 1;
      hasMoreBerita = true;
      container.innerHTML = "";
      loadBerita(getCategoryFromPage());
    }
  });
  socket.on("update_events", () => loadEvents());
  socket.on("update_carousel", () => loadCarousel());
  socket.on("update_dana", () => loadDanaInfo());
  socket.on("update_buku", () => loadBuku());
  socket.on("update_pengurus", () => {
    const category = getCategoryFromPage();
    loadPengurus(category);
  });
}

function getCategoryFromPage() {
  const bodyClasses = document.body.classList;
  const path = window.location.pathname.toLowerCase();
  if (bodyClasses.contains("indexak") || path.endsWith("/prokerak.html"))
    return "AK";
  if (
    bodyClasses.contains("indexppa") ||
    path.endsWith("/prokerpppa.html")
  )
    return "PPPA";
  if (
    bodyClasses.contains("indexpkp") ||
    path.endsWith("/prokerptkp.html")
  )
    return "PTKP";
  if (bodyClasses.contains("indexkpp") || path.endsWith("/prokerkpp.html"))
    return "KPP";
  if (bodyClasses.contains("indexkp") || path.endsWith("/prokerkp.html"))
    return "KP";
  if (bodyClasses.contains("indexpp") || path.endsWith("/prokerpp.html"))
    return "PP";
  return "";
}

// Fungsi Fetch Pengurus Secara Dinamis
function getSocialUrl(value) {
  const socialValue = String(value || "").trim();
  if (!socialValue) return "";

  const username = socialValue.replace(/^@/, "");
  let candidate = socialValue;

  if (/^[A-Za-z0-9._]+$/.test(username)) {
    candidate = `https://www.instagram.com/${username}/`;
  } else if (/^(?:www\.)?instagram\.com(?:\/|$)/i.test(socialValue)) {
    candidate = `https://${socialValue}`;
  }

  try {
    const url = new URL(candidate);
    if (!["http:", "https:"].includes(url.protocol)) return "";

    if (/^(www\.)?instagram\.com$/i.test(url.hostname)) {
      const profilePath = url.pathname.split("/").filter(Boolean);
      if (
        profilePath.length !== 1 ||
        !/^[A-Za-z0-9._]{1,30}$/.test(profilePath[0])
      ) {
        return "";
      }
    }

    return url.href;
  } catch {
    return "";
  }
}

const PERSONNEL_SOCIALS = Object.freeze({
  "fitrah ade dikiansyah": "https://www.instagram.com/_fitrahade/",
  "azri azhad azizan s. meliala": "https://www.instagram.com/azrisembiring_/",
  "sahara aulia nasution": "https://www.instagram.com/ssharaqnst/",
  "ilham maulana": "https://www.instagram.com/ilhammaulanaa_12/",
  "muhammad hayqal bani hakim tanjung": "https://www.instagram.com/qarlbanihakim?igsh=OG05bmEyczZ4ZHNi",
  "mhd hayqal bani hakim tanjung": "https://www.instagram.com/qarlbanihakim?igsh=OG05bmEyczZ4ZHNi",
  "m hayqal tanjung": "https://www.instagram.com/qarlbanihakim?igsh=OG05bmEyczZ4ZHNi",
  "taufik hidayat batubara": "https://www.instagram.com/fikdayatt/",
  "amar raya dirangga": "https://www.instagram.com/diranggaa/",
  "raihan fadilla harahap": "https://www.instagram.com/rei_harahap/",
  "rizki ananda marpaung": "https://www.instagram.com/rizkyanandamrp/",
  "ahmad azhar sitorus": "https://www.instagram.com/azhar_sitorus26/",
  "haddi andika dalimunthe": "https://www.instagram.com/haddimuthe/",
  jumarik: "https://www.instagram.com/jmarikz_14/",
  syafian: "https://www.instagram.com/xyapiann/",
  "m.agis nirodi": "https://www.instagram.com/_mhmmdagispjtt/",
  "m.zefanya ali": "https://www.instagram.com/zefanya_457/",
  "awal diwangga": "https://www.instagram.com/Wanggal1205/",
  jamaluddin: "https://www.instagram.com/ijalemmubin/",
});

function getPersonnelSocialUrl(name, value) {
  const nameKey = String(name || "")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase();
  return getSocialUrl(value) || PERSONNEL_SOCIALS[nameKey] || "";
}

function normalizePersonnelSocialLinks() {
  document.querySelectorAll(".pengurus-item").forEach((person) => {
    const control = person.querySelector("a.btn, button.btn");
    if (!control) return;

    const name = person.querySelector(".pengurus-name")?.textContent;
    const socialUrl = getPersonnelSocialUrl(name, control.getAttribute("href"));
    let url;
    try {
      url = new URL(socialUrl);
    } catch {
      url = null;
    }

    const profilePath = url?.pathname.split("/").filter(Boolean) || [];
    const validInstagram =
      url &&
      /^(www\.)?instagram\.com$/i.test(url.hostname) &&
      profilePath.length === 1 &&
      /^[A-Za-z0-9._]{1,30}$/.test(profilePath[0]);

    if (!validInstagram) {
      const unavailable = document.createElement("span");
      unavailable.className = "text-muted small";
      unavailable.textContent = "IG belum tersedia";
      control.replaceWith(unavailable);
      return;
    }

    const link = document.createElement("a");
    link.className = control.className;
    link.href = url.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Instagram";
    control.replaceWith(link);
  });
}

function orderContactPeople() {
  const contactCard = [...document.querySelectorAll("aside .card")].find(
    (card) => card.querySelector(".card-title")?.textContent.includes("Kontak Pengajuan"),
  );
  if (!contactCard) return;

  const secretaryRow = contactCard
    .querySelector('img[alt="Sekretaris Umum"]')
    ?.closest(".d-flex");
  const adminRow = contactCard
    .querySelector('img[alt="Admin Kesekretariatan"]')
    ?.closest(".d-flex");

  if (secretaryRow && adminRow && secretaryRow.parentElement === adminRow.parentElement) {
    adminRow.parentElement.insertBefore(secretaryRow, adminRow);
  }
}

async function loadPengurus(bidang) {
  const container = document.getElementById("pengurusContainer");
  if (!container) return;

  try {
    const response = await fetch(`${API_URL}/pengurus`);
    const result = await response.json();
    const data = result.data || [];

    // Filter data pengurus harian (PH) dan sesuai bidang saat ini
    const phData = data.filter((p) => p.bidang === "PH");
    const bidangData = bidang
      ? data.filter((p) => p.bidang === bidang)
      : data.filter((p) => p.bidang !== "PH");

    let html =
      '<div class="d-flex flex-wrap justify-content-center gap-4 w-100">';

    // Looping Pengurus Harian
    phData.forEach((p) => {
      const socialUrl = getPersonnelSocialUrl(p.nama, p.sosmed);
      const img = p.file_path
        ? `http://localhost:3000${p.file_path}`
        : "../strukturan.png/seksinyaAUHH.png";
      html += `
        <div class="namaKeumuman">
          <div class="pengurus-item">
            <img src="${img}" class="circle-crop" alt="Foto ${p.nama}" />
            <div>
              <h3 class="pengurus-name">${p.nama}</h3>
              <p class="pengurus-title">${p.jabatan}</p>
              ${socialUrl ? `<a href="${socialUrl}" class="btn" target="_blank" rel="noopener noreferrer">Instagram</a>` : ""}
            </div>
          </div>
        </div>`;
    });

    html +=
      '</div><div class="d-flex flex-wrap justify-content-center gap-4 w-100 mt-4">';

    // Looping Pengurus Bidang
    bidangData.forEach((p) => {
      const socialUrl = getPersonnelSocialUrl(p.nama, p.sosmed);
      const img = p.file_path
        ? `http://localhost:3000${p.file_path}`
        : "../strukturan.png/seksinyaAUHH.png";
      html += `
        <div class="namaPengurus">
          <div class="pengurus-item">
            <img class="circle-crop" src="${img}" alt="Foto ${p.nama}" />
            <div>
              <h3 class="pengurus-name">${p.nama}</h3>
              <p class="pengurus-title">${p.jabatan}</p>
              ${socialUrl ? `<a href="${socialUrl}" class="btn" target="_blank" rel="noopener noreferrer">Instagram</a>` : ""}
            </div>
          </div>
        </div>`;
    });

    html += "</div>";
    container.innerHTML = html;
  } catch (err) {
    console.error("Gagal memuat pengurus:", err);
  }
}

// Logic Form Pengaduan
const helpForm = document.getElementById("helpForm");
const buktiInput = document.getElementById("bukti");
const preview = document.getElementById("preview");

if (helpForm && buktiInput && preview) {
  buktiInput.addEventListener("change", () => {
    while (preview.firstChild) preview.removeChild(preview.firstChild);
    const file = buktiInput.files[0];
    if (!file) return;
    const fileURL = URL.createObjectURL(file);
    if (file.type.startsWith("image/")) {
      const img = document.createElement("img");
      img.src = fileURL;
      img.style.maxWidth = "200px";
      preview.appendChild(img);
    } else if (file.type.startsWith("video/")) {
      const video = document.createElement("video");
      video.src = fileURL;
      video.controls = true;
      video.style.maxWidth = "300px";
      preview.appendChild(video);
    } else {
      preview.appendChild(
        document.createTextNode(`File terpilih: ${file.name}`),
      );
    }
  });
}

if (helpForm) {
  helpForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const idStr = document.getElementById("identitas").value.trim();
    const nimStr = document.getElementById("nim").value.trim();
    const contakStr = document.getElementById("kontak").value.trim();
    const jurusanStr = document.getElementById("jurusan").value;
    const fakultasStr = document.getElementById("fakultas").value;
    const subject = document.getElementById("subject").value.trim();
    const description = document.getElementById("description").value.trim();
    const buktiFile = buktiInput ? buktiInput.files[0] : null;

    if (
      validateFormStrict(
        idStr,
        nimStr,
        contakStr,
        jurusanStr,
        fakultasStr,
        subject,
        description,
        buktiFile,
      )
    ) {
      const idempotencyKey = crypto.randomUUID
        ? crypto.randomUUID()
        : Date.now().toString();
      const formData = new FormData();
      formData.append("identitas", idStr);
      formData.append("nim", nimStr);
      formData.append("kontak", contakStr);
      formData.append("jurusan", jurusanStr);
      formData.append("fakultas", fakultasStr);
      formData.append("subject", subject);
      formData.append("description", description);
      formData.append("bukti", buktiFile);

      try {
        const response = await fetch(`${API_URL}/pengaduan`, {
          method: "POST",
          headers: { "X-Idempotency-Key": idempotencyKey },
          body: formData,
        });
        if (response.ok) {
          alert("Terima kasih, pengaduan anda telah tersimpan aman.");
          helpForm.reset();
          if (preview) preview.innerHTML = "";
        } else alert("Gagal mengirim ke database.");
      } catch (error) {
        alert("Terjadi kesalahan jaringan.");
      }
    }
  });
}

function validateFormStrict(
  identitas,
  nim,
  kontak,
  jurusan,
  fakultas,
  subject,
  description,
  buktiFile,
) {
  const regexNIM = /^[0-9]{8,15}$/;
  const regexHP = /^(08|\+62)[0-9]{8,13}$/;
  const regexTextSafe = /^[a-zA-Z0-9\s.,'()-]+$/;
  if (!regexNIM.test(nim)) {
    alert("NIM Ditolak: Harus berupa angka 8-15 digit.");
    return false;
  }
  if (!regexHP.test(kontak)) {
    alert("Kontak Ditolak: Harus format valid.");
    return false;
  }
  if (
    !identitas ||
    !regexTextSafe.test(identitas) ||
    !subject ||
    !description
  ) {
    alert("Teks Ditolak: Harap isi tanpa karakter berbahaya.");
    return false;
  }
  if (!jurusan || !fakultas) {
    alert("Ditolak: Harap pilih Fakultas dan Jurusan.");
    return false;
  }
  if (!buktiFile) {
    alert("Ditolak: Harap lampirkan bukti file.");
    return false;
  }
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/jpg",
    "video/mp4",
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ];
  if (!allowedTypes.includes(buktiFile.type)) {
    alert("File Ditolak: Format tidak didukung.");
    return false;
  }
  if (buktiFile.size > 10 * 1024 * 1024) {
    alert("File Ditolak: Ukuran max 10MB.");
    return false;
  }
  return true;
}

let currentBeritaPage = 1;
let isBeritaLoading = false;
let hasMoreBerita = true;

async function loadCarousel() {
  const container = document.getElementById("carouselData");
  if (!container) return;
  try {
    const response = await fetch(`${API_URL}/carousel`);
    const data = await response.json();
    if (data.length > 0) {
      container.innerHTML = "";
      data.forEach((slide, index) => {
        const item = document.createElement("div");
        item.className = `carousel-item ${index === 0 ? "active" : ""}`;
        const img = document.createElement("img");
        img.src = `http://localhost:3000${slide.file_path}`;
        img.className = "d-block w-100";
        item.appendChild(img);
        container.appendChild(item);
      });
    }
  } catch (err) {}
}

async function loadBerita(category = "") {
  if (isBeritaLoading || !hasMoreBerita) return;
  isBeritaLoading = true;
  const container = document.getElementById("beritaContainer");
  if (!container) return;

  try {
    let fetchUrl = `${API_URL}/berita?page=${currentBeritaPage}&limit=6`;
    if (category) fetchUrl += `&bidang=${category}`;
    const response = await fetch(fetchUrl);
    const result = await response.json();
    const { data: dataBerita, total } = result;
    const beritaTemplate = document.getElementById("beritaTemplate");

    if (!Array.isArray(dataBerita) || dataBerita.length === 0) {
      if (currentBeritaPage === 1)
        container.innerHTML =
          '<div class="col-12 text-center text-muted py-4">Belum ada berita.</div>';
      hasMoreBerita = false;
      return;
    }

    dataBerita.forEach((berita) => {
      const imageURL = berita.file_path
        ? `http://localhost:3000${berita.file_path}`
        : "https://via.placeholder.com/300x200?text=No+Image";
      const clone = beritaTemplate.content.cloneNode(true);
      clone.querySelector("img").src = imageURL;
      clone.querySelector(".card-title").textContent = berita.judul;
      const contentText = clone.querySelector(".card-text");
      contentText.textContent = berita.konten;
      contentText.classList.add("text-truncate");
      clone.querySelector(".text-muted").textContent = new Date(
        berita.created_at,
      ).toLocaleDateString("id-ID");

      const btnReadMore = document.createElement("button");
      btnReadMore.className = "btn btn-link p-0 text-success mt-2";
      btnReadMore.textContent = "Baca Selengkapnya";
      btnReadMore.onclick = () => {
        contentText.classList.toggle("text-truncate");
        btnReadMore.textContent = contentText.classList.contains(
          "text-truncate",
        )
          ? "Baca Selengkapnya"
          : "Tutup";
      };
      clone.querySelector(".card-body").appendChild(btnReadMore);
      container.appendChild(clone);
    });

    if (container.children.length >= total) hasMoreBerita = false;
    else currentBeritaPage++;
  } catch (err) {
  } finally {
    isBeritaLoading = false;
  }
}

async function loadBuku() {
  const container = document.getElementById("bukuContainer");
  const template = document.getElementById("bukuTemplate");
  if (!container || !template) return;
  try {
    const response = await fetch(`${API_URL}/buku?limit=8`);
    const result = await response.json();
    container.innerHTML = "";
    const books = result.data || [];
    if (books.length === 0) {
      container.innerHTML =
        '<p class="col-12 text-muted">Belum ada buku yang tersedia.</p>';
      return;
    }
    books.forEach((buku) => {
      const clone = template.content.cloneNode(true);
      clone.querySelector(".book-title").textContent = buku.judul;
      clone.querySelector(".book-author").textContent =
        buku.penulis || "Anonim";
      const link = clone.querySelector(".book-link");
      if (buku.file_path) link.href = `http://localhost:3000${buku.file_path}`;
      else link.style.display = "none";
      container.appendChild(clone);
    });
  } catch (err) {
    container.innerHTML =
      '<p class="col-12 text-muted">Perpustakaan belum dapat dimuat.</p>';
  }
}

async function loadProker(departemen = "") {
  const container = document.getElementById("prokerContainer");
  const template = document.getElementById("beritaTemplate");
  if (!container || !template) return;
  try {
    const response = await fetch(`${API_URL}/proker`);
    const result = await response.json();
    container.innerHTML = "";
    let visibleCount = 0;
    (result.data || []).forEach((p) => {
      if (
        departemen &&
        p.departemen_id?.toUpperCase() !== departemen.toUpperCase()
      )
        return;
      visibleCount++;
      const clone = template.content.cloneNode(true);
      clone.querySelector("img").src = p.file_path
        ? `http://localhost:3000${p.file_path}`
        : "https://via.placeholder.com/300x200?text=Proker";
      clone.querySelector(".card-title").textContent = p.nama_proker;
      const contentText = clone.querySelector(".card-text");
      contentText.textContent = p.deskripsi;
      clone.querySelector(".text-muted").textContent =
        `Bidang: ${p.departemen_id}`;
      const btnReadMore = document.createElement("button");
      btnReadMore.className = "btn btn-link p-0 text-success mt-2";
      btnReadMore.textContent = "Baca Selengkapnya";
      btnReadMore.onclick = () => {
        contentText.classList.toggle("text-truncate");
        btnReadMore.textContent = contentText.classList.contains(
          "text-truncate",
        )
          ? "Baca Selengkapnya"
          : "Tutup";
      };
      clone.querySelector(".card-body").appendChild(btnReadMore);
      container.appendChild(clone);
    });
    if (visibleCount === 0)
      container.innerHTML =
        '<div class="col-12 text-center text-muted py-4">Belum ada program kerja untuk bidang ini.</div>';
  } catch (err) {}
}

async function loadEvents() {
  const container = document.getElementById("eventContainer");
  if (!container) return;
  try {
    const response = await fetch(`${API_URL}/events?limit=3`);
    const result = await response.json();
    container.innerHTML = "";
    if (!result.data || result.data.length === 0) {
      container.innerHTML =
        '<p class="text-muted">Tidak ada event mendatang.</p>';
      return;
    }
    result.data.forEach((event) => {
      const eventCard = document.createElement("div");
      eventCard.className = "col-md-4 mb-4 fade-in";
      eventCard.innerHTML = `<div class="card h-100 shadow-sm"><div class="card-body"><h5 class="card-title text-success">${event.judul}</h5><p class="card-text text-truncate">${event.deskripsi || ""}</p><p class="card-text"><small class="text-muted">${new Date(event.tanggal).toLocaleDateString("id-ID")} - ${event.lokasi}</small></p></div></div>`;
      container.appendChild(eventCard);
    });
  } catch (err) {}
}

window.addEventListener("scroll", () => {
  if (
    window.innerHeight + window.scrollY >= document.body.offsetHeight - 500 &&
    !isBeritaLoading
  )
    loadBerita();
});

function OrganisationalChart() {
  const [data, setData] = React.useState([]);
  const fetchData = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/stats/growth");
      const json = await res.json();
      setData(json);
    } catch (err) {}
  };
  React.useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);
  React.useEffect(() => {
    if (data.length === 0) return;
    const ctx = document.getElementById("growthChartCanvas");
    if (!ctx) return;
    const existingChart = Chart.getChart("growthChartCanvas");
    if (existingChart) existingChart.destroy();
    new Chart(ctx, {
      type: "line",
      data: {
        labels: data.map((d) => d.bulan),
        datasets: [
          {
            label: "Jumlah Anggota",
            data: data.map((d) => d.jumlah),
            borderColor: "#006400",
            backgroundColor: "rgba(0, 100, 0, 0.1)",
            tension: 0.4,
            fill: true,
          },
        ],
      },
      options: { responsive: true, maintainAspectRatio: false },
    });
  }, [data]);
  return React.createElement(
    "div",
    { style: { height: "100%", width: "100%" } },
    React.createElement("canvas", { id: "growthChartCanvas" }),
  );
}

document.addEventListener("DOMContentLoaded", () => {
  initJourneyExperience();
  normalizePersonnelSocialLinks();
  orderContactPeople();

  const category = getCategoryFromPage();
  loadCarousel();
  loadBerita(category);
  loadBuku();
  loadEvents();
  loadDanaInfo();
  loadGrowthChart();
  loadProker(category);
  loadPengurus(category); // Menambahkan load pengurus otomatis

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("active");
      });
    },
    { rootMargin: "-5% 0px -5% 0px", threshold: 0.15 },
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
});

async function loadDanaInfo() {
  const container = document.getElementById("danaInfoContainer");
  if (!container) return;
  try {
    const response = await fetch(`${API_URL}/dana?limit=1`);
    const result = await response.json();
    const latestDana = result.data?.[0];
    if (latestDana) {
      container.innerHTML = `<div class="card-body"><h6 class="card-title text-success">Informasi Dana Terbaru</h6><p class="card-text small text-muted mb-1">${latestDana.judul}</p><p class="card-text small text-muted mb-3">Rp${Number(latestDana.amount).toLocaleString("id-ID")}</p>${latestDana.file_path ? `<a href="http://localhost:3000${latestDana.file_path}" target="_blank" class="btn btn-sm btn-outline-success">Lihat Laporan</a>` : ""}</div>`;
    } else
      container.innerHTML = `<div class="card-body"><h6 class="card-title text-success">Informasi Dana</h6><p class="card-text small text-muted">Belum ada data dana.</p></div>`;
  } catch (err) {}
}

function loadGrowthChart() {
  const chartRoot =
    document.getElementById("growth-chart-root") ||
    document.getElementById("growth-chart-root-sidebar");
  if (chartRoot && typeof ReactDOM !== "undefined")
    ReactDOM.createRoot(chartRoot).render(
      React.createElement(OrganisationalChart),
    );
}
