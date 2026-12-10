import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  getTransactions,
  addTransaction,
  deleteTransaction
} from "../controllers/transactionController.js";

const router = express.Router();

router.use(authMiddleware);
router.get("/", getTransactions);
router.post("/", addTransaction);
router.delete("/:id", deleteTransaction);

export default router;
