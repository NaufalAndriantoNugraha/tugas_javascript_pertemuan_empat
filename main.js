class Kendaraan {
  constructor(merek, model, tahun, hargaSewa) {
    this.merek = merek;
    this.model = model;
    this.tahun = tahun;
    this.hargaSewa = hargaSewa;
    this.tersedia = true;
  }

  tampilkanInformasi() {
    console.log(
      `Merek: ${this.merek}, Model: ${this.model}, ${this.tahun}, Harga sewa: ${this.hargaSewa}, Tersedia: ${this.tersedia}`,
    );
  }

  getInfo() {
    return `${this.tahun} ${this.merek} ${this.model}`;
  }

  getHarga() {
    return `Rp ${this.hargaSewa.toLocaleString("id-ID")}/hari`;
  }

  gantiKetersediaanKendaraan() {
    this.tersedia = !this.tersedia;
  }
}

class Mobil extends Kendaraan {
  constructor(merek, model, tahun, hargaSewa, kapasitasPenumpang) {
    super(merek, model, tahun, hargaSewa);
    this.jenis = "Mobil";
    this.kapasitasPenumpang = kapasitasPenumpang;
  }

  tampilkanInformasi() {
    console.log(
      `Mobil, ${super.tampilkanInformasi()}, Kapasitas penumpang: ${this.kapasitasPenumpang}`,
    );
  }
}

class Pelanggan {
  constructor(nama, nomorTelepon) {
    this.nama = nama;
    this.nomorTelepon = nomorTelepon;
    this.kendaraanDisewa = null;
    this.riwayatTransaksi = [];
  }

  sewaKendaraan(kendaraan, jumlahHari) {
    if (!kendaraan.tersedia) {
      console.log(
        `Gagal menyewa kendaraan: Kendaraan ${kendaraan.getInfo()} sedang tidak tersedia.`,
      );
      return false;
    }

    if (this.kendaraanDisewa) {
      console.log(
        `Gagal menyewa kendaraan: ${this.nama} masih menyewa kendaraan lain (${this.kendaraanDisewa.getInfo()}).`,
      );
      return false;
    }
    const totalBiaya = kendaraan.hargaSewa * jumlahHari;
    const tanggalSewa = new Date().toLocaleDateString("id-ID");

    const transaksi = {
      kendaraan: kendaraan.getInfo(),
      jumlahHari,
      totalBiaya,
      tanggalSewa,
      status: "Aktif",
    };

    this.kendaraanDisewa = kendaraan;
    this.riwayatTransaksi.push(transaksi);

    kendaraan.tersedia = false;
    console.log(`Berhasil! ${this.nama} menyewa ${kendaraan.getInfo()}`);
    console.log(
      `   Durasi: ${jumlahHari} hari | Total: Rp ${totalBiaya.toLocaleString("id-ID")}`,
    );
    return true;
  }

  kembalikanKendaraan() {
    if (!this.kendaraanDisewa) {
      console.log(`${this.nama} tidak sedang menyewa kendaraan apapun.`);
      return false;
    }

    const kendaraan = this.kendaraanDisewa;
    kendaraan.tersedia = true;

    const transaksiAktif = this.riwayatTransaksi.find(
      (t) => t.status === "Aktif",
    );

    if (transaksiAktif) transaksiAktif.status = "Selesai";

    console.log(`${this.nama} telah mengembalikan ${kendaraan.getInfo()}.`);
    this.kendaraanDisewa = null;
    return true;
  }
  getInfo() {
    const statusSewa = this.kendaraanDisewa
      ? this.kendaraanDisewa.getInfo()
      : "Tidak menyewa";
    return `${this.nama} (${this.nomorTelepon}) → ${statusSewa}`;
  }
}

class SistemManajemenTransportasi {
  constructor() {
    this.daftarKendaraan = [];
    this.daftarPelanggan = [];
  }

  tambahKendaraan(kendaraan) {
    this.daftarKendaraan.push(kendaraan);
  }

  tambahPelanggan(pelanggan) {
    this.daftarPelanggan.push(pelanggan);
  }

  tampilkanPelangganAktif() {
    const aktif = this.daftarPelanggan.filter(
      (p) => p.kendaraanDisewa !== null,
    );
    console.log("Daftar pelanggan yang sedang menyewa kendaraan");

    if (aktif.length === 0) {
      console.log("  (Tidak ada pelanggan yang sedang menyewa kendaraan)");
    } else {
      aktif.forEach((p, i) => {
        const t = p.riwayatTransaksi.find((t) => t.status === "Aktif");
        console.log(`\n  ${i + 1}. Pelanggan  : ${p.nama}`);
        console.log(`     Telepon    : ${p.nomorTelepon}`);
        console.log(`     Kendaraan  : ${p.kendaraanDisewa.getInfo()}`);
        console.log(`     Durasi     : ${t.jumlahHari} hari`);
        console.log(
          `     Total      : Rp ${t.totalBiaya.toLocaleString("id-ID")}`,
        );
        console.log(`     Tgl Sewa   : ${t.tanggalSewa}`);
      });
    }
    console.log("");
  }

  tampilkanSemuaKendaraan() {
    console.log("Daftar Kendaraan");
    this.daftarKendaraan.forEach((k, i) => {
      const status = k.tersedia ? "Tersedia" : "Disewa";
      console.log(`  ${i + 1}. ${k.getInfo()} | ${k.getHarga()} | ${status}`);
    });
    console.log("");
  }
}

const sistem = new SistemManajemenTransportasi();

const mobil1 = new Mobil("Toyota", "Avanza", 2022, 350000, 7);
const mobil2 = new Mobil("Honda", "Brio", 2023, 280000, 5);
const mobil3 = new Mobil("Daihatsu", "Taruna", 2006, 60000, 2);

sistem.tambahKendaraan(mobil1);
sistem.tambahKendaraan(mobil2);
sistem.tambahKendaraan(mobil3);

const pelanggan1 = new Pelanggan("Adi Sentosa", "001122334455");
const pelanggan2 = new Pelanggan("Bambang Gelora", "666778899");
const pelanggan3 = new Pelanggan("Agus Purnomo", "3322449900");

sistem.tambahPelanggan(pelanggan1);
sistem.tambahPelanggan(pelanggan2);
sistem.tambahPelanggan(pelanggan3);
sistem.tampilkanSemuaKendaraan();

pelanggan1.sewaKendaraan(mobil1, 4);
pelanggan2.sewaKendaraan(mobil2, 7);
pelanggan3.sewaKendaraan(mobil3, 5);

sistem.tampilkanPelangganAktif();

pelanggan1.kembalikanKendaraan();

sistem.tampilkanPelangganAktif();
sistem.tampilkanSemuaKendaraan();
