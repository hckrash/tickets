const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.json({ message: 'SupportDesk API Running 🚀' })
})

app.listen(5001, () => {
  console.log('Server running on port 5001')
})
