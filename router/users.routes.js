const {Router} = require("express")
const { registr, login, deleteuser, updateuser } = require("../controller/users.controller")
const { superadmin } = require("../middleware/authorization")




const usersrouter= Router()

usersrouter.post("/register", registr)
usersrouter.post("/login", login)
usersrouter.delete("/delete_user/:id",superadmin, deleteuser)
usersrouter.put("/update_user/:id",superadmin, updateuser)

module.exports = usersrouter