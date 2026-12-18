const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const bookRoutes = require('./routes/bookRoutes')

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000
const MONGODB_URI =
  process.env.MONGODB_URL || 'mongodb://127.0.0.1:27017/library_management_db'

app.use(express.json())
app.use('/books', bookRoutes)

mongoose
  .connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    useCreateIndex: true,
    useFindAndModify: false,
  })
  .then(() => {
    console.log('Connected to MongoDB')
  })
  .catch(err => {
    console.error('MongoDB connection error:', err)
  })

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })
}

module.exports = app
