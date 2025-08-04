require("dotenv").config();
const express = require("express");
const app = express();
const otpRoutes = require("./src/routes/otpRoutes");
const cors = require("cors");
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173", // your frontend Vite port
    credentials: true, // needed if you're using cookies or sessions
  })
);
const PORT = process.env.PORT || 3001;
app.use("/api/otp", otpRoutes);

// cors
app.listen(PORT, () => console.log(`Phone service running on port ${PORT}`));
