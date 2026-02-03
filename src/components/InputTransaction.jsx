import { useEffect, useState } from "react";
import Modal from "./Modal";
import { useTransaction } from "../context/TransactionContext";

export default function InputTransaction() {
  const {
    addTransaction,
    updateTransaction,
    editTransaction,
    setEditTransaction,
  } = useTransaction();

  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    kategori: "",
    jumlah: "",
    deskripsi: "",
    tipe: "",
  });

  // 🔄 ISI FORM SAAT EDIT
  useEffect(() => {
    if (editTransaction) {
      setForm({
        kategori: editTransaction.kategori,
        jumlah: editTransaction.jumlah,
        deskripsi: editTransaction.deskripsi,
        tipe: editTransaction.tipe,
      });
      setOpen(true);
    }
  }, [editTransaction]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editTransaction) {
      updateTransaction(editTransaction.id, form);
      setEditTransaction(null);
    } else {
      addTransaction(form);
    }

    setForm({ kategori: "", jumlah: "", tipe: "", deskripsi: "" });
    setOpen(false);
  };

  const handleClose = () => {
    setOpen(false);
    setEditTransaction(null);
  };

  return (
    <>
      {/* ADD BUTTON */}
      <button
        onClick={() => setOpen(true)}
        className="btn btn-primary mt-6 mb-6"
      >
        + Add Record
      </button>

      {open && (
        <Modal onClose={handleClose}>
          <h2 className="text-lg font-semibold mb-4">
            {editTransaction ? "Edit Transaksi" : "Tambah Transaksi"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              value={form.kategori}
              onChange={(e) => setForm({ ...form, kategori: e.target.value })}
              className="input input-bordered w-full"
              placeholder="Kategori"
              required
            />

            <input
              type="number"
              value={form.jumlah}
              onChange={(e) => setForm({ ...form, jumlah: e.target.value })}
              className="input input-bordered w-full"
              placeholder="Jumlah"
              required
            />

            <textarea
              value={form.deskripsi}
              onChange={(e) => setForm({ ...form, deskripsi: e.target.value })}
              className="textarea textarea-bordered w-full"
              placeholder="Deskripsi"
            />

            <select
              value={form.tipe}
              onChange={(e) => setForm({ ...form, tipe: e.target.value })}
              className="select select-bordered w-full"
              required
            >
              <option value="">Pilih Tipe</option>
              <option value="pemasukan">Pemasukan</option>
              <option value="pengeluaran">Pengeluaran</option>
            </select>

            <button className="btn btn-primary w-full">
              {editTransaction ? "Update" : "Simpan"}
            </button>
          </form>
        </Modal>
      )}
    </>
  );
}
