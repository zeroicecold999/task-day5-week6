// 1. Function Declaration
function tampilkanSambutan() {
  console.log("=== Selamat Datang di Bengkel Motor Amanah ===");
}

tampilkanSambutan();
tampilkanSambutan();

// 2. Function dengan Parameter & Argumen
function tampilkanDetail(item, harga, durasi) {
  console.log("Jasa/Item       :", item);
  console.log("Harga           : Rp", harga);
  console.log("Durasi          :", durasi, "menit");
  console.log("-----------------------------------");
}

tampilkanDetail("Ganti Ban", 45000, 20);
tampilkanDetail("Ganti Oli", 70000, 30);

// 3. Parameter dengan Nilai Default
function hitungBiayaTambahan(biayaService, biayaAdmin = 5000) {
  return biayaService + biayaAdmin;
}

// Uji coba 2 kondisi (dengan default dan tanpa default)
console.log("Biaya (Admin Default) : Rp", hitungBiayaTambahan(50000));
console.log("Biaya (Admin Kustom)  : Rp", hitungBiayaTambahan(50000, 10000));
console.log("-----------------------------------");

// 4. Function dengan Return
function hitungSubtotal(harga, jumlah) {
  return harga * jumlah;
}

// Menyimpan hasil return ke variabel dan menjumlahkan hasilnya
const subtotalOli = hitungSubtotal(70000, 1);
const subtotalBan = hitungSubtotal(45000, 2);
const totalPengerjaan = subtotalOli + subtotalBan;

console.log("Subtotal Oli          : Rp", subtotalOli);
console.log("Subtotal Ban (2 item) : Rp", subtotalBan);
console.log("Total Pengerjaan      : Rp", totalPengerjaan);
console.log("-----------------------------------");

// 5. Function Expression (Versi Function Expression dari hitungSubtotal)
const hitungSubtotalExpression = function(harga, jumlah) {
  return harga * jumlah;
};

// Bukti hasil sama dengan fungsi asli
console.log("Hasil Function Exp    : Rp", hitungSubtotalExpression(70000, 1));
console.log("-----------------------------------");

// 6. Arrow Function
// Arrow Function Ringkas (Satu baris / Implicit Return)
const hitungDiskon = (total) => total * 0.1;

// Arrow Function Multi-baris (Menggunakan {} dan return)
const hitungTotalAkhir = (total, diskon, biayaAdmin) => {
  const totalSetelahDiskon = total - diskon;
  return totalSetelahDiskon + biayaAdmin;
};

// 7. Simulasi Akhir (Menggabungkan Semua Function)
function cetakStruk(item, harga, jumlah, durasi) {
  tampilkanSambutan();
  tampilkanDetail(item, harga, durasi);

  const subtotal = hitungSubtotal(harga, jumlah);
  const diskon = hitungDiskon(subtotal);
  const totalBiaya = hitungTotalAkhir(subtotal, diskon, 5000);

  console.log("Subtotal              : Rp", subtotal);
  console.log("Diskon Member (10%)   : Rp", diskon);
  console.log("Biaya Admin Service   : Rp 5000");
  console.log("===================================");
  console.log("TOTAL STRUK           : Rp", totalBiaya);
  console.log("===================================\n");
}

// Memanggil simulasi cetak struk akhir
cetakStruk("Tune Up & Servis", 150000, 1, 45);