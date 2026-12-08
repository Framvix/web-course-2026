import express from "express";
import cors from "cors";
import "./db.js";
import categories from "./routes/categories.js";
import transactions from "./routes/transactions.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/categories", categories);
app.use("/transactions", transactions);
app.listen(3001, () => console.log("Server: http://localhost:3001"));
