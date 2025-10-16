const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.static(__dirname));
app.use(cors());
app.use(bodyParser.json());

// ✅ FIX: Add "mongodb+srv://" before your Atlas connection string
mongoose.connect(
  "mongodb+srv://lilacapp:Kiru123@cluster0.yomzbp0.mongodb.net/studentDB?retryWrites=true&w=majority&appName=Cluster0",
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  }
);

const studentSchema = new mongoose.Schema({
  roll: Number,
  name: String,
  marks: Number,
});

const Student = mongoose.model("Student", studentSchema);

// Routes
app.get("/api/students", async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).send(err);
  }
});

app.post("/api/students", async (req, res) => {
  try {
    const newStudent = new Student(req.body);
    await newStudent.save();
    res.status(201).json(newStudent);
  } catch (err) {
    res.status(500).send(err);
  }
});

app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));
