export default function TransactionList({ transactions, onDelete }) {
  if (!transactions.length) {
    return <div className="empty-state"><h3>No transactions yet</h3><p>Add your first income or expense above.</p></div>;
  }

  return (
    <div className="table-scroll">
      <table>
        <thead><tr><th>Description</th><th>Type</th><th>Date</th><th>Amount</th><th>Action</th></tr></thead>
        <tbody>
          {transactions.map((item) => (
            <tr key={item._id}>
              <td>{item.title}</td>
              <td><span className={`type-pill ${item.type}`}>{item.type}</span></td>
              <td>{new Date(item.date).toLocaleDateString()}</td>
              <td className={item.type === "income" ? "income-text" : "expense-text"}>
                {item.type === "income" ? "+" : "-"}₹{Number(item.amount).toFixed(2)}
              </td>
              <td><button className="delete-button" onClick={() => onDelete(item._id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
