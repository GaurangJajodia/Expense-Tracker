export default function SummaryCards({ transactions }) {
  const income = transactions.filter(item => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount), 0);
  const expenses = transactions.filter(item => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount), 0);
  const balance = income - expenses;

  return (
    <section className="summary-grid">
      <article className="summary-card"><p>Total income</p><h2 className="income-text">₹{income.toFixed(2)}</h2></article>
      <article className="summary-card"><p>Total expenses</p><h2 className="expense-text">₹{expenses.toFixed(2)}</h2></article>
      <article className="summary-card"><p>Current balance</p><h2>₹{balance.toFixed(2)}</h2></article>
    </section>
  );
}
