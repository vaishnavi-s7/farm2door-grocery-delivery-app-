import cookieParser from "cookie-parser";
import express from "express";
import cors from "cors";
import connectDB from "./configs/db.js";
import "dotenv/config";
import userRouter from "./routes/userRouter.js";
import sellerRouter from "./routes/sellerRouter.js";
import connectCloudinary from "./configs/coludinary.js";
import productRouter from "./routes/productRoute.js";
import cartRouter from "./routes/cartRouter.js";
import addressRouter from "./routes/addressRouter.js";
import orderRouter from "./routes/orderRouter.js";

const app = express();
await connectDB();
await connectCloudinary();

//allow multiple origins
const allowedOrigins = ["http://localhost:5173"];
app.use(
  cors({
    origin: "http://localhost:5173",   
    credentials: true,          // allow cookies/auth headers
  })
);

//middlewares
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: allowedOrigins, credential: true }));

app.get("/", (req, res) => {
  res.send("API working");
});

app.use("/api/user", userRouter);
app.use("/api/seller", sellerRouter);
app.use("/api/product", productRouter);
app.use("/api/cart", cartRouter);
app.use("/api/address", addressRouter);
app.use("/api/order", orderRouter);

app.listen(8000, "localhost", () => {
  console.log("App running in http://localhost:8000");
});
