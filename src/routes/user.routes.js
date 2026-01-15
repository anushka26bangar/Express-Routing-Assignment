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
  data.users.push(req.body)
  writeData(data)
  res.status(201).json({ message: "User added successfully" })
})

router.get("/", (req, res) => {
  const data = readData()
  res.status(200).json(data.users)
})

router.get("/:userId", (req, res) => {
  const data = readData()
  const user = data.users.find(u => u.id == req.params.userId)

  if (!user) {
    return res.status(404).json({ message: "User not found" })
  }

  res.status(200).json(user)
})

router.put("/update/:userId", (req, res) => {
  const data = readData()
  let found = false

  data.users = data.users.map(user => {
    if (user.id == req.params.userId) {
      found = true
      return { ...user, ...req.body }
    }
    return user
  })

  if (!found) {
    return res.status(404).json({ message: "User not found" })
  }

  writeData(data)
  res.status(200).json({ message: "User updated successfully" })
})

router.delete("/delete/:userId", (req, res) => {
  const data = readData()
  const initialLength = data.users.length

  data.users = data.users.filter(user => user.id != req.params.userId)

  if (initialLength === data.users.length) {
    return res.status(404).json({ message: "User not found" })
  }

  writeData(data)
  res.status(200).json({ message: "User deleted successfully" })
})

export default router
