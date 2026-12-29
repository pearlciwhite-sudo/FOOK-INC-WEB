// Ganti dengan nomor WhatsApp resmi penerima order (format 628..., tanpa tanda +)
const NOMOR_WA = "6281234567890";

// Contoh data menu (silakan ganti dengan menu, harga, dan foto asli FOOK_inc)
const daftarMenu = [
  {
    nama: "Es Kopi Susu Gula Aren",
    kategori: "Kopi",
    harga: "Rp 20.000",
    deskripsi: "Espresso segar dengan susu creamy dan gula aren.",
    foto: "gambar/kopi-susu.jpg"
  },
  {
    nama: "Americano Dingin",
    kategori: "Kopi",
    harga: "Rp 18.000",
    deskripsi: "Kopi hitam dingin yang ringan dan menyegarkan.",
    foto: "gambar/americano.jpg"
  },
  {
    nama: "Matcha Latte",
    kategori: "Non-Kopi",
    harga: "Rp 22.000",
    deskripsi: "Perpaduan bubuk matcha lembut dan susu segar.",
    foto: "gambar/matcha.jpg"
  },
  {
    nama: "Rice Bowl Ayam Krispi",
    kategori: "Makanan",
    harga: "Rp 28.000",
    deskripsi: "Nasi hangat dengan ayam renyah dan saus pilihan.",
    foto: "gambar/rice-bowl.jpg"
  }
];

function buatLinkWA(pesan) {
  return `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(pesan)}`;
}

// Isi tombol WA utama dan tombol WA melayang
const pesanUmum = "Halo Kak, saya mau tanya/pesan menu di FOOK_inc dari website.";
document.getElementById("heroWaBtn").href = buatLinkWA(pesanUmum);
document.getElementById("floatWaBtn").href = buatLinkWA(pesanUmum);

// Menampilkan kartu menu
const menuGrid = document.getElementById("menuGrid");

function tampilkanMenu(kategoriPilihan) {
  menuGrid.innerHTML = "";

  const hasil = kategoriPilihan === "Semua"
    ? daftarMenu
    : daftarMenu.filter(item => item.kategori === kategoriPilihan);

  hasil.forEach(item => {
    const pesanOrder = `Halo Kak, saya mau pesan ${item.nama} (1) dari website FOOK_inc.`;
    const card = document.createElement("div");
    card.className = "menu-card";
    card.innerHTML = `
      <img src="${item.foto}" alt="${item.nama}" onerror="this.style.display='none'">
      <div class="menu-body">
        <span class="menu-cat">${item.kategori}</span>
        <h3 class="menu-name">${item.nama}</h3>
        <p class="menu-desc">${item.deskripsi}</p>
        <div class="menu-footer">
          <span class="menu-price">${item.harga}</span>
          <a href="${buatLinkWA(pesanOrder)}" target="_blank" class="btn-order">Pesan Item Ini</a>
        </div>
      </div>
    `;
    menuGrid.appendChild(card);
  });
}

// Tombol filter kategori
const filterBtns = document.querySelectorAll(".filter-btn");
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    tampilkanMenu(btn.dataset.kategori);
  });
});

// Tampilkan semua menu saat halaman pertama kali dibuka
tampilkanMenu("Semua");