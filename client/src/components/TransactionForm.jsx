import { useState } from "react";

export default function TransactionForm({ onAdd }) {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    type: "expense",
    date: new Date().toISOString().slice(0, 10)
  });

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    onAdd(form);
    setForm({ ...form, title: "", amount: "" });
  }

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <label>Description<input name="title" value={form.title} onChange={updateField} placeholder="e.g. Groceries" required /></label>
      <label>Amount<input name="amount" type="number" min="0.01" step="0.01" value={form.amount} onChange={updateField} placeholder="0.00" required /></label>
      <label>Type<select name="type" value={form.type} onChange={updateField}><option value="expense">Expense</option><option value="income">Income</option></select></label>
      <label>Date<input name="date" type="date" value={form.date} onChange={updateField} required /></label>
      <button className="primary-button" type="submit">Add transaction</button>
    </form>
  );
}
