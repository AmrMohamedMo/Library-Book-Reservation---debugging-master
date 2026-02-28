require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const bookRoutes = require("./routes/bookRoutes");

const app = express();
app.use(express.json());

app.use( express.urlencoded() );
// no port & .env
const port = process.env.PORT || 4000;

// const connectDB = async () => {
//   await mongoose.connect(process.env.DB_URL);
//   console.log("DB Connected");
// };

const dbconnection = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
};

dbconnection();

app.use("/api", bookRoutes);

// app.listen(3000, () => console.log("Library Server Running"));
app.listen(port, () => console.log("Library Server Running"));
