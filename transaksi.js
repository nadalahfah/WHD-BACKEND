const baseUrl = "http://localhost:3000/api/transaksi";

async function loadData() {
  const res = await fetch(baseUrl);
  const data = await res.json();

  const table = document.getElementById("dataTable");
  table.innerHTML = "";

  data.forEach(t => {
    table.innerHTML += `
      <tr>
        <td>${t.nama}</td>
        <td>${t.jenis}</td>
        <td>${t.total}</td>
        <td>
          <button onclick="editData('${t._id}')">Edit</button>
          <button onclick="hapusData('${t._id}')">Hapus</button>
        </td>
      </tr>
    `;
  });
}

function editData(id) {
  localStorage.setItem("editId", id);
  window.location.href = "beli.html";
}

async function hapusData(id) {
  if (!confirm("Yakin hapus data ini?")) return;
  await fetch(`${baseUrl}/${id}`, { method: "DELETE" });
  loadData();
}

loadData();
