const express = require("express")
const authcontroller = require("../controllers/auth.controller")

const router = express.Router()

/* POST /api/auth/register */
router.post("/register", authcontroller.userRegisterController)

/* POST /api/auth/register */
router.post("/login", authcontroller.userLoginController)



module.exports = router