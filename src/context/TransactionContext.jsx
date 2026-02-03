import { createContext, useContext, useEffect, useState } from "react";

const TransactionContext = createContext();

const API_URL =
  "https://697ed622d1548030ab648fc5.mockapi.io/api/v1/cashflow/transaction";

export function TransactionProvider({ children }) {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentData, setCurrentData] = useState([]);
  const [editTransaction, setEditTransaction] = useState(null);

  const itemPerPage = 10;
  const indexOfLastItem = currentPage * itemPerPage;
  const indexOfFirstItem = indexOfLastItem - itemPerPage;

  const maxPage =
    transactions.length > 0 ? Math.ceil(transactions.length / itemPerPage) : 1;

  const fetchTransactions = async () => {
    setLoading(true);
    const res = await fetch(API_URL);
    const data = await res.json();
    setTransactions(data);
    setLoading(false);
  };

  const addTransaction = async (formData) => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const newData = await res.json();
    setTransactions((prev) => [newData, ...prev]);
  };

  const updateTransaction = async (id, payload) => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const updated = await res.json();

    // setTransactions((prev) =>
    //   prev.map((item) => (item.id === id ? updated : item)),
    // );
  };

  const deleteTransaction = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    setTransactions((prev) => prev.filter((item) => item.id !== id));
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  useEffect(() => {
    setCurrentData(transactions?.slice(indexOfFirstItem, indexOfLastItem));
  }, [transactions, currentPage]);

  return (
    <TransactionContext.Provider
      value={{
        currentData,
        currentPage,
        transactions,
        loading,
        maxPage,
        addTransaction,
        deleteTransaction,
        updateTransaction,
        setCurrentPage,
        editTransaction,
        setEditTransaction,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
}

// custom hook (biar rapi)
export const useTransaction = () => useContext(TransactionContext);
