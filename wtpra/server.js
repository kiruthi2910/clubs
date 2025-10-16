const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

mongoose.connect('mongodb+srv://muthukumari:muthukumari@cluster0.uro5dab.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

// Schema & Model
const employeeSchema = new mongoose.Schema({
  name: String,
  role: String,
  department: String,
  salary: Number
});
const Employee = mongoose.model('Employee', employeeSchema);

// Routes
app.get('/api/employees', async (req, res) => {
  const employees = await Employee.find();
  res.json(employees);
});

app.post('/api/employees', async (req, res) => {
  const emp = new Employee(req.body);
  const saved = await emp.save();
  res.json(saved);
});

app.put('/api/employees/:id', async (req, res) => {
  const updated = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

app.delete('/api/employees/:id', async (req, res) => {
  const deleted = await Employee.findByIdAndDelete(req.params.id);
  res.json(deleted);
});

app.listen(3000, () => console.log('Server running on port 3000'));
