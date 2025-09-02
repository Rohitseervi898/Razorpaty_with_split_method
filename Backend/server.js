import dotenv from "dotenv"
dotenv.config({
    path: './.env'
})
import express from "express"
import cors from "cors"
import bodyParser from "body-parser"

import orderRoutes from "./routes/orderRoutes.js"
import paymentRoutes from "./routes/paymentRoutes.js"


const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use("/api/order", orderRoutes);
app.use("/api/payment", paymentRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
