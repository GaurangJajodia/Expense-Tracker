import Transaction from "../models/Transaction.js";

export async function getTransactions(req, res) {
  try {
    const transactions = await Transaction.find({ user: req.userId }).sort({ date: -1 });
    res.json(transactions);
  } catch {
    res.status(500).json({ message: "Could not load transactions." });
  }
}

export async function addTransaction(req, res) {
  try {
    const { title, amount, type, date } = req.body;
    if (!title || !amount || Number(amount) <= 0 || !["income", "expense"].includes(type)) {
      return res.status(400).json({ message: "Enter a title, positive amount and valid type." });
    }

    const transaction = await Transaction.create({
      user: req.userId,
      title: title.trim(),
      amount: Number(amount),
      type,
      date: date || new Date()
    });
    res.status(201).json(transaction);
  } catch {
    res.status(500).json({ message: "Could not add transaction." });
  }
}

export async function deleteTransaction(req, res) {
  try {
    const transaction = await Transaction.findOneAndDelete({
      _id: req.params.id,
      user: req.userId
    });
    if (!transaction) return res.status(404).json({ message: "Transaction not found." });
    res.json({ message: "Transaction deleted." });
  } catch {
    res.status(500).json({ message: "Could not delete transaction." });
  }
}
