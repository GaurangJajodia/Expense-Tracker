import { useEffect, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import SummaryCards from "../components/SummaryCards.jsx";
import TransactionForm from "../components/TransactionForm.jsx";
import TransactionList from "../components/TransactionList.jsx";
import Message from "../components/Message.jsx";
import Loading from "../components/Loading.jsx";
import { apiRequest } from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Dashboard() {
  const { token } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  async function loadTransactions() {
    try {
      const data = await apiRequest("/transactions", {}, token);
      setTransactions(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadTransactions(); }, []);

  async function addTransaction(form) {
    setMessage("");
    try {
      await apiRequest("/transactions", { method: "POST", body: JSON.stringify(form) }, token);
      setMessage("Transaction added successfully.");
      await loadTransactions();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function deleteTransaction(id) {
    setMessage("");
    try {
      await apiRequest(`/transactions/${id}`, { method: "DELETE" }, token);
      setTransactions(current => current.filter(item => item._id !== id));
      setMessage("Transaction deleted.");
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <>
      <Navbar />
      <main className="page-container">
        <div className="page-heading"><div><h1>Your finances</h1><p className="muted">Track your income and expenses in one place.</p></div></div>
        <SummaryCards transactions={transactions} />
        <section className="content-card">
          <h2>Add a transaction</h2>
          <TransactionForm onAdd={addTransaction} />
        </section>
        <section className="content-card">
          <div className="section-heading"><h2>Transaction history</h2><span className="muted">{transactions.length} records</span></div>
          <Message>{message}</Message>
          {loading ? <Loading text="Loading transactions..." /> : <TransactionList transactions={transactions} onDelete={deleteTransaction} />}
        </section>
      </main>
    </>
  );
}
