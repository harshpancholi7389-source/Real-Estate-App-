const express = require('express')
const cors = require('cors')
const db = require('./db')

const app = express()

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.send('Backend Running Successfully')
})

app.post('/api/inquiry', (req, res) => {
  const { name, email, phone, message } = req.body

  const sql = `
    INSERT INTO inquiries(name, email, phone, message)
    VALUES (?, ?, ?, ?)
  `

  db.query(sql, [name, email, phone, message], (err, result) => {
    if (err) {
      console.log(err)
      return res.status(500).json({ error: 'Database Error' })
    }

    res.status(201).json({
      message: 'Inquiry Submitted'
    })
  })
})

app.listen(5000, () => {
  console.log('Backend running on port 5000')
})
