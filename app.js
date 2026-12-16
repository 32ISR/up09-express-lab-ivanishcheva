const express = require('express')
const paintingsRouter = require('./routes/painting')
const app = express()
app.use(express.json())

app.use((req, res, next) => {
  const startedAt = new Date()

  res.on('finish', () => {
    console.log(startedAt, req.method, req.originalUrl)
  })  
  next()
})

app.get('/api', (req, res) => {
  res.json({"messages": "Добро пожаловать"})
})

app.use("/api/painting", paintingsRouter)

app.use((req, res) => {
    res.json({error: `Маршрут ${req.originalUrl} не найден`}).status(404)
}),

module.exports = app