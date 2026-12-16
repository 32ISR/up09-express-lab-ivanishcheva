const express = require('express')

const router = express.Router()

let painting = [{
    id: 192837189237, 
    title: "Мона Лиза",
    description: null,
    year: 1519,
    author: "Леонардо да Винчи"
},

{
    id: 192235189237, 
    title: "Тайная вечеря",
    description: null,
    year: 1498,
    author: "Леонардо да Винчи"
},

{
    id: 192907189237, 
    title: "Рождение Венеры",
    description: null,
    year: 1286,
    author: "Сандро Боттичелли"
}]

router.get('/', (req, res) => {
    res.status(200).json(painting)
    
})

// TODO: создание товара
router.post("/", (req, res) => {
    const { title, description, year, author } = req.body
    if (String(title).trim().length < 6) return res.status(401).json({ error: "Поле 'title' минимально 6 символов" })

    const newPainting = {
        id: Date.now(),
        title: title.trim(),
        description: description?.trim() ?? null,
        year: year ?? null,
        author: author.trim(),

    }

    painting.push(newPainting)

    res.status(201).json(newPainting)
})

// TODO: найдите товар по id и верните его
router.get("/:id", (req, res) => {
    const { id } = req.params
    const paintingl = painting.find((el) => el.id === Number(id))
    if (!paintingl) return res.status(404).json({ error: "Картина не найдена" })
    res.status(200).json(paintingl)
})

// TODO: обновите товар по id
router.patch("/:id", (req, res) => {
    const { id: paramId } = req.params
    const index = painting.findIndex((el) => el.id === Number(paramId))
    if (!index === -1) return res.status(404).json({ error: "Картина не найдена" })
    
    const {id: _id, ...changes} = req.body

   painting[index] = {...painting[index], ...changes}

    res.status(200).json(painting[index])
})


// TODO: удалите товар по id
router.delete("/:id", (req, res) => {
     const { id } = req.params
    const task = painting.find((el) => el.id === Number(id))
    if (!task) return res.status(404).json({ error: "Картина не найдена" })

    painting = painting.filter(el => el.id !== Number(id))    
    res.status(204).end()
})
module.exports = router