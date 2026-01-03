const express = require("express");
const cors = require("cors");
const path = require("path");
const mongoose = require("mongoose");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// MongoDB connection
mongoose.connect(
  "mongodb+srv://abdurrahman:dawar%40%268457@cluster0.t4dbfmt.mongodb.net/formDB"
)
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

// Schema
const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String
});

// Model
const User = mongoose.model("User", UserSchema);

// API route
app.post("/submit", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();

    console.log("Saved to MongoDB:", user);

    res.json({
      success: true,
      message: "Form data saved to MongoDB successfully!",
      data: user
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
