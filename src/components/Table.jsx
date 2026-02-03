import React from "react";
import { useTransaction } from "../context/TransactionContext";

function TableSkeleton({ rows = 10 }) {
  return (
    <table className="table w-2/4 max-md:w-10/12 animate-pulse">
      <thead>
        <tr>
          <th>NO</th>
          <th>Date</th>
          <th>Category</th>
          <th>Description</th>
          <th>Cost</th>
          <th>Type</th>
        </tr>
      </thead>
      <tbody>
        {[...Array(rows)].map((_, i) => (
          <tr key={i}>
            <td>
              <div className="h-4 bg-gray-700 rounded w-8"></div>
            </td>
            <td>
              <div className="h-4 bg-gray-700 rounded w-24"></div>
            </td>
            <td>
              <div className="h-4 bg-gray-700 rounded w-24"></div>
            </td>
            <td>
              <div className="h-4 bg-gray-700 rounded w-32"></div>
            </td>
            <td>
              <div className="h-4 bg-gray-700 rounded w-32"></div>
            </td>
            <td>
              <div className="h-4 bg-gray-700 rounded w-32"></div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function Table() {
  const { currentData, loading, deleteTransaction, setEditTransaction } =
    useTransaction();

  if (loading) {
    return <TableSkeleton rows={10} />;
  }

  if (currentData.length === 0) {
    return <p className="mt-4 text-center">Data tidak ditemukan</p>;
  }

  return (
    <div className="w-full flex justify-center items-center mt-7">
      <table className="hidden md:table w-2/4 max-md:w-10/12 border border-gray-800 rounded-lg pt-4">
        <thead className="">
          <tr>
            <th className="p-2">No</th>
            <th className="p-2">Date</th>
            <th className="p-2">Category</th>
            <th className="p-2">Description</th>
            <th className="p-2">Cost</th>
            <th className="p-2">Type</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {currentData.map((item, index) => (
            <tr key={item.id} className="border-t">
              <td className="p-2">{item.id}</td>
              <td className="p-2">
                {new Date(item.createdAt).toLocaleString("id-ID")}
              </td>
              <td className="p-2">{item.kategori}</td>
              <td className="p-2">{item.deskripsi}</td>
              <td className="p-2">{item.jumlah}</td>
              <td className="p-2">{item.tipe}</td>

              <td className="p-2">
                <button
                  onClick={() => setEditTransaction(item)}
                  className="btn btn-warning btn-xs mr-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteTransaction(item.id)}
                  className="btn btn-error btn-xs"
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="md:hidden w-10/12 space-y-4 pt-4">
        {currentData.map((item) => (
          <div key={item.id} className="border rounded-lg p-4 shadow-sm ">
            <div className="flex justify-between">
              <span className="font-semibold">Tanggal</span>
              <span>{new Date(item.createdAt).toLocaleString("id-ID")}</span>
            </div>

            <div className="flex justify-between mt-2">
              <span className="font-semibold">Kategori</span>
              <span>{item.kategori}</span>
            </div>

            <div className="mt-2">
              <span className="font-semibold">Deskripsi</span>
              <p className="text-sm text-gray-600">{item.deskripsi}</p>
            </div>

            <div className="flex justify-between mt-2">
              <span className="font-semibold">Jumlah</span>
              <span>{item.jumlah}</span>
            </div>

            <div className="flex justify-between mt-2">
              <span className="font-semibold">Tipe</span>
              <span>{item.tipe}</span>
            </div>

            <button
              onClick={() => deleteTransaction(item.id)}
              className="btn btn-error btn-xs mt-4 w-full"
            >
              Hapus
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
