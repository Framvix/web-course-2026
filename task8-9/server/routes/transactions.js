import { Router } from "express";
import { listTransactions, createTransaction, editTransaction, removeTransaction } from "../controllers/transactionController.js";

const router = Router();
router.get("/", listTransactions);
router.post("/", createTransaction);
router.put("/:id", editTransaction);
router.delete("/:id", removeTransaction);
export default router;
