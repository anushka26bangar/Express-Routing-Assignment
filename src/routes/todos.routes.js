import express from "express"
import fs from "fs"

const router = express.Router()

const readData = () => {
  const data = fs.readFileSync("src/db.json", "utf-8")
  return JSON.parse(data)
}

const writeData = (data) => {
  fs.writeFileSync("src/db.json", JSON.stringify(data, null, 2))
}

router.post("/add", (req, res) => {
  const data = readData()
  data.todos.push(req.body)
  writeData(data)
  res.status(201).json({ message: "Todo added successfully" })
})

router.get("/", (req, res) => {
  const data = readData()
  res.status(200).json(data.todos)
})

router.get("/:todoId", (req, res) => {
  const data = readData()
  const todo = data.todos.find(t => t.id == req.params.todoId)

  if (!todo) {
    return res.status(404).json({ message: "Todo not found" })
  }

  res.status(200).json(todo)
})

router.put("/update/:todoId", (req, res) => {
  const data = readData()
  let found = false

  data.todos = data.todos.map(todo => {
    if (todo.id == req.params.todoId) {
      found = true
      return { ...todo, ...req.body }
    }
    return todo
  })

  if (!found) {
    return res.status(404).json({ message: "Todo not found" })
  }

  writeData(data)
  res.status(200).json({ message: "Todo updated successfully" })
})

router.delete("/delete/:todoId", (req, res) => {
  const data = readData()
  const initialLength = data.todos.length

  data.todos = data.todos.filter(todo => todo.id != req.params.todoId)

  if (initialLength === data.todos.length) {
    return res.status(404).json({ message: "Todo not found" })
  }

  writeData(data)
  res.status(200).json({ message: "Todo deleted successfully" })
})

export default router
