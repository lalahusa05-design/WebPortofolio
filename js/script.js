// =========================================================
// Portofolio Laili Rodhiatul Husna
// =========================================================

// ---------- Nomor & email tujuan formulir ----------
const EMAIL_TUJUAN = "lalahusa05@gmail.com";
const NOMOR_WHATSAPP = "6285694270249";

// ---------- 1. Menu HP menutup setelah tautan diklik ----------
const menu = document.getElementById("mainNav");
const navLinks = document.querySelectorAll("#mainNav .nav-link");

document.querySelectorAll(".site-nav a").forEach(function (link) {
  link.addEventListener("click", function () {
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

// ---------- 2. Menu aktif & tombol kembali ke atas ----------
const sections = document.querySelectorAll("#home, main section");
const backToTop = document.getElementById("backToTop");

function updateOnScroll() {
  let current = "home";
  sections.forEach(function (section) {
    if (section.getBoundingClientRect().top <= 120) {
      current = section.id;
    }
  });

  // Di ujung halaman, selalu tandai bagian terakhir
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    current = sections[sections.length - 1].id;
  }

  navLinks.forEach(function (link) {
    const active = link.getAttribute("href") === "#" + current;
    link.classList.toggle("active", active);
    if (active) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  backToTop.classList.toggle("show", window.scrollY > 400);
}

window.addEventListener("scroll", updateOnScroll, { passive: true });
window.addEventListener("resize", updateOnScroll);
updateOnScroll();

// ---------- 3. Validasi formulir kontak ----------
const form = document.getElementById("contactForm");
const fields = [form.elements.nama, form.elements.email, form.elements.subjek, form.elements.pesan];
const sendOptions = document.getElementById("sendOptions");

// Mengembalikan pesan kesalahan, atau "" jika isian benar
function getError(field) {
  const value = field.value.trim();
  const label = field.labels[0].textContent;

  if (value === "") {
    return label + " wajib diisi.";
  }
  if (field.name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
    return "Format email belum benar. Contoh: nama@email.com";
  }
  if (field.name === "pesan" && value.length < 10) {
    return "Pesan minimal 10 karakter.";
  }
  return "";
}

function validate(field) {
  const error = getError(field);
  field.classList.toggle("is-invalid", error !== "");
  field.setAttribute("aria-invalid", error !== "");
  document.getElementById(field.id + "Error").textContent = error;
  return error === "";
}

fields.forEach(function (field) {
  field.addEventListener("input", function () {
    sendOptions.hidden = true; // isian berubah, pesan harus disiapkan ulang
    if (field.classList.contains("is-invalid")) {
      validate(field);
    }
  });
});

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const invalid = fields.filter(function (field) {
    return !validate(field);
  });

  if (invalid.length > 0) {
    sendOptions.hidden = true;
    invalid[0].focus();
    return;
  }

  const nama = form.elements.nama.value.trim();
  const email = form.elements.email.value.trim();
  const subjek = form.elements.subjek.value.trim();
  const pesan = form.elements.pesan.value.trim();
  const isi = "Nama: " + nama + "\nEmail: " + email + "\n\n" + pesan;

  document.getElementById("sendEmail").href =
    "mailto:" + EMAIL_TUJUAN +
    "?subject=" + encodeURIComponent(subjek) +
    "&body=" + encodeURIComponent(isi);

  document.getElementById("sendWhatsapp").href =
    "https://wa.me/" + NOMOR_WHATSAPP +
    "?text=" + encodeURIComponent("Subjek: " + subjek + "\n" + isi);

  sendOptions.hidden = false;
  sendOptions.focus();
});
