const express = require("express");

const mongoose = require("mongoose");

const cors = require("cors");

const dotenv = require("dotenv");

const path = require("path");

dotenv.config();

const app = express();

console.log("SERVER STARTED ✅");

// =====================================
// ✅ MIDDLEWARE
// =====================================

app.use(cors());

app.use(express.json({

  limit: "100mb"

}));

app.use(express.urlencoded({

  extended: true,

  limit: "100mb"

}));

// =====================================
// ✅ STATIC FOLDER
// =====================================

app.use(

  "/uploads",

  express.static(

    path.join(__dirname, "uploads")

  )

);

// =====================================
// ✅ ROUTES
// =====================================

// AUTH
app.use(

  "/api/auth",

  require("./routes/authRoutes")

);

// MEMORY
app.use(

  "/api/memory",

  require("./routes/memoryRoutes")

);

// AI ROUTE
app.use(

  "/api/ai",

  require("./routes/aiMemoryRoutes")

);

// =====================================
// ✅ NOTES ROUTE
// =====================================

app.use(

  "/api/notes",

  require("./routes/noteRoutes")

);

// =====================================
// ✅ RESULTS ROUTE
// =====================================

app.use(

  "/api/results",

  require("./routes/resultRoutes")

);

// =====================================
// ✅ STUDENTS ROUTE
// =====================================

app.use(

  "/api/students",

  require("./routes/studentRoutes")

);

// =====================================
// ✅ ATTENDANCE ROUTE
// =====================================

app.use(

  "/api/attendance",

  require("./routes/attendanceRoutes")

);

// =====================================
// ✅ EVENTS ROUTE
// =====================================

app.use(

  "/api/events",

  require("./routes/eventRoutes")

);

// =====================================
// ✅ NEW FUND ATTENDANCE ROUTE
// =====================================

app.use(

  "/api/fund-attendance",

  require("./routes/fundAttendanceRoutes")

);

// =====================================
// ✅ TEST ROUTE
// =====================================

app.get("/", (req, res) => {

  res.send("Backend Working ✅");

});

// =====================================
// ✅ DATABASE
// =====================================

mongoose.connect(

  process.env.MONGO_URI

)

.then(() => {

  console.log("MongoDB Connected ✅");

})

.catch((err) => {

  console.log(err);

});

// =====================================
// ✅ SERVER
// =====================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

  console.log(

    `Server Running on ${PORT}`

  );

});