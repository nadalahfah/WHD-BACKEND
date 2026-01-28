const editId = localStorage.getItem("editId");

function ubahForm() {
  const jenis = document.getElementById("jenis").value;
  document.getElementById("formPulsa").style.display =
    jenis === "Pulsa" ? "block" : "none";
  document.getElementById("formBarang").style.display =
    jenis === "Elektronik" ? "block" : "none";
}

async function simpanData() {
  const data = {
    idTransaksi: document.getElementById("id_transaksi").value,
    nama: document.getElementById("nama_pelanggan").value,
    jenis: document.getElementById("jenis").value,
    telp: document.getElementById("no_telp").value,
    nominal: Number(document.getElementById("nominal").value || 0),
    total: Number(document.getElementById("total").value)
  };

  const url = editId
    ? `http://localhost:3000/api/transaksi/${editId}`
    : "http://localhost:3000/api/transaksi";

  const method = editId ? "PUT" : "POST";

  await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  localStorage.removeItem("editId");
  window.location.href = "transaksi.html";
}

if (editId) {
  fetch(`http://localhost:3000/api/transaksi/${editId}`)
    .then(res => res.json())
    .then(data => {
      document.getElementById("id_transaksi").value = data.idTransaksi;
      document.getElementById("nama_pelanggan").value = data.nama;
      document.getElementById("jenis").value = data.jenis;
      document.getElementById("total").value = data.total;

      ubahForm();

      if (data.jenis === "Pulsa") {
        document.getElementById("no_telp").value = data.telp;
        document.getElementById("nominal").value = data.nominal;
      }
    });
}
