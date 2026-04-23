import {Router, Request,  Response} from "express"

import { loginUser, registerUser } from "../controllers/user_controller";

const router = Router()


router.post("/login", loginUser)
router.post("/register", registerUser)

export default router;