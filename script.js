let antrian = [];
let nomor = 1;

// Customer
function ambilNomor() {
  let idPasien = document.getElementById('idPasien').value;
  let idResep = document.getElementById('idResep').value;
  if(idPasien && idResep){
    antrian.push(nomor);
    document.getElementById('hasilCustomer').innerText = `Nomor antrian Anda: ${nomor}`;
    updateStatus(nomor);
    estimasiWaktuTunggu();
    nomor++;
  } else {
    alert("Isi ID Pasien dan ID Resep terlebih dahulu!");
  }
}

function updateStatus(no) {
  let posisi = antrian.indexOf(no) + 1;
  if(posisi > 0){
    document.getElementById('statusAntrian').innerText = `Posisi Anda di antrian: ${posisi}`;
  }
}

function estimasiWaktuTunggu() {
  let rataWaktu = 5; // rata-rata 5 menit per pasien
  let posisi = antrian.length;
  document.getElementById('estimasiWaktu').innerText = `Estimasi waktu tunggu: ${posisi * rataWaktu} menit`;
}

// Admin
function panggilAwal() {
  if(antrian.length > 0){
    let dipanggil = antrian.shift();
    document.getElementById('hasilAdmin').innerText = `Memanggil nomor antrian: ${dipanggil}`;
  } else {
    document.getElementById('hasilAdmin').innerText = "Tidak ada antrian!";
  }
}

function panggilNomor() {
  let pilih = parseInt(document.getElementById('pilihNomor').value);
  let index = antrian.indexOf(pilih);
  if(index !== -1){
    antrian.splice(index,1);
    document.getElementById('hasilAdmin').innerText = `Memanggil nomor antrian: ${pilih}`;
  } else {
    document.getElementById('hasilAdmin').innerText = "Nomor tidak ditemukan!";
  }
}

// Simulasi Monte Carlo
function simulasiMonteCarlo() {
  let jumlah = parseInt(document.getElementById('jumlahPelanggan').value);
  let waktu = parseInt(document.getElementById('rentangWaktu').value);
  if(jumlah && waktu){
    let hasil = [];
    for(let i=0; i<jumlah; i++){
      let randomWaktu = Math.floor(Math.random() * waktu) + 1;
      hasil.push(`Pelanggan ${i+1} dilayani dalam ${randomWaktu} menit`);
    }
    document.getElementById('hasilSimulasi').innerText = hasil.join("\n");
  } else {
    alert("Isi jumlah pelanggan dan rentang waktu!");
  }
}
// Fungsi untuk menampilkan tanggal real-time
function updateTanggal() {
  const now = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  document.getElementById('tanggal').innerText = now.toLocaleDateString('id-ID', options);
}
updateTanggal();
