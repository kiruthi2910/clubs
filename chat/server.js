const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const path = require('path')

const app = express()
app.use(cors())
app.use(express.json())
app.use(express.static('public'))

mongoose.connect('mongodb+srv://muthukumari:muthukumari@cluster0.uro5dab.mongodb.net/employees?retryWrites=true&w=majority&appName=Cluster0', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err))

const chatSchema = new mongoose.Schema({
  user: String,
  message: String,
  time: { type: Date, default: Date.now }
})

const Chat = mongoose.model('Chat', chatSchema)

app.get('/api/messages', async (req, res) => {
  const msgs = await Chat.find().sort({ time: 1 })
  res.json(msgs)
})

app.post('/api/messages', async (req, res) => {
  const msg = new Chat(req.body)
  await msg.save()
  res.json(msg)
})

app.listen(3000, () => console.log('Chat server running on port 3000'))
