//npm 
//mongodb+srv://muthukumari:muthukumari@cluster0.uro5dab.mongodb.net/employees?retryWrites=true&w=majority&appName=Cluster0

const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())
app.use(express.static('public'))

mongoose.connect('mongodb+srv://muthukumari:muthukumari@cluster0.uro5dab.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err))

const employeeSchema = new mongoose.Schema({
  name: String,
  email: String,
  position: String,
  salary: Number
})

const Employee = mongoose.model('Employee', employeeSchema)

app.get('/api/employees', async (req, res) => {
  const data = await Employee.find()
  res.json(data)
})

app.post('/api/employees', async (req, res) => {
  const emp = new Employee(req.body)
  await emp.save()
  res.json(emp)
})

app.put('/api/employees/:id', async (req, res) => {
  const updated = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true })
  res.json(updated)
})

app.delete('/api/employees/:id', async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id)
  res.json({ message: 'Deleted' })
})

app.listen(3001, () => console.log('Server running on port 3001'))
