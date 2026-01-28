const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/whd_counter")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

const Transaksi = mongoose.model(
  "Transaksi",
  {
    idTransaksi: String,
    nama: String,
    jenis: String,
    telp: String,
    nominal: Number,
    total: Number
  },
  "transaksis" // ⬅️ INI KUNCI UTAMA
);

// TEST
app.get("/", (req, res) => {
  res.send("Backend jalan 🚀");
});

// CREATE
app.post("/api/transaksi", async (req, res) => {
  await new Transaksi(req.body).save();
  res.json({ message: "Transaksi berhasil disimpan" });
});

// READ ALL
app.get("/api/transaksi", async (req, res) => {
  const data = await Transaksi.find();
  res.json(data);
});

// READ BY ID
app.get("/api/transaksi/:id", async (req, res) => {
  const data = await Transaksi.findById(req.params.id);
  res.json(data);
});

// UPDATE
app.put("/api/transaksi/:id", async (req, res) => {
  await Transaksi.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Transaksi berhasil diupdate" });
});

// DELETE
app.delete("/api/transaksi/:id", async (req, res) => {
  await Transaksi.findByIdAndDelete(req.params.id);
  res.json({ message: "Transaksi berhasil dihapus" });
});

app.listen(3000, () => {
  console.log("Server jalan di http://localhost:3000");
});
