const express = require("express");
const cors = require("cors");
require("dotenv").config();
require("./config/db");
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/auth"));
app.use("/api/assets", require("./routes/assets"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server Running on ${PORT}`);
});
const maintenanceRoutes=require("./routes/maintenance");

app.use("/api/maintenance",maintenanceRoutes);
const bookingRoutes=require("./routes/booking");
app.use("/api/bookings",bookingRoutes);