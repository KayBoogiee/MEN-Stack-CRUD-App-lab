require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const methodOverride = require('method-override')
const app = express()

// MongoDB connection
//mongoose.connect(process.env.MONGO_URI, {
 // useNewUrlParser: true,
  //useUnifiedTopology: true,
//})
//.then(() => console.log('MongoDB connected'))
//.catch(err => console.log(err))

// Middleware
app.set('view engine', 'ejs')
app.use(express.urlencoded({ extended: true }))
app.use(methodOverride('_method'))
app.use(express.static('public'))

// Routes test
app.get('/test', (req, res) => {
  res.send('Server is running!')
})

// Start server
const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))

