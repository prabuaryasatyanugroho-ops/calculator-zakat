// CALCULATOR ZAKAT

const display = document.getElementById("display");
const rincianZakat = document.getElementById("rincianzakat");
document.getElementById("hitung").style.display = "block"; // Tampilkan tombol Hitung saat awal
document.getElementById("rincianzakat").style.display = "block"; // Tampilkan rincian zakat saat awal
document.getElementById("return-button").style.display = "none"; // Sembunyikan tombol Return saat awal
document.getElementById("hasil-container").style.display = "none"; // Sembunyikan hasil saat awal

function appendToDisplay(input) {
    display.value += input;
}

function clearDisplay() {
    display.value = "";
}

function calculate() { 

    document.getElementById("rincianzakat").style.display = "none"; // Sembunyikan rincian zakat saat menghitung
    document.getElementById("hitung").style.display = "none"; // Sembunyikan tombol Hitung saat menghitung
    // 1. Ambil data dari semua input
    const rumah = parseFloat(document.getElementById("rumah").value) || 0;
    const kendaraan = parseFloat(document.getElementById("kendaraan").value) || 0;
    const tabungan = parseFloat(document.getElementById("tabungan").value) || 0;
    const emas = parseFloat(document.getElementById("emas").value) || 0;
    const piutang = parseFloat(document.getElementById("Piutang").value) || 0;
    const hutang = parseFloat(document.getElementById("hutang").value) || 0;

    // 2. Hitung Total Harta Bersih
    const totalHarta = rumah + kendaraan + tabungan + emas + piutang - hutang;
    
    // 3. Langsung hitung zakat 2.5%
    const zakatAmount = totalHarta * 2.5 / 100;

    // 4. Tampilkan Hasil
    document.getElementById("hasil-container").style.display = "block";
    document.getElementById("return-button").style.display = "block";
    
    // Jika hasilnya minus (karena hutang lebih besar), tampilkan Rp 0
    if (zakatAmount > 0) {
        document.getElementById("teks-hasil").innerHTML = 
            "Zakat yang harus dibayar: <span>Rp " + zakatAmount.toLocaleString('id-ID') + "</span>";
    } else {
        document.getElementById("teks-hasil").innerHTML = 
            "<span>Tidak ada zakat yang perlu dibayar (Harta Rp 0 atau minus).</span>";
    }
}

// Fungsi Tombol Return
function resetForm() {
    document.getElementById("hasil-container").style.display = "none";
    document.getElementById("return-button").style.display = "none";
    document.getElementById("rincianzakat").style.display = "block"; // Tampilkan rincian zakat saat reset
    document.getElementById("hitung").style.display = "block"; // Tampilkan tombol Hitung saat reset    
    
    // Menghapus semua isi textbox
    const inputs = document.querySelectorAll('#calculator input');
    inputs.forEach(input => input.value = "");
}