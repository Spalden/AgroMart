// routes/user.routes.js
import { login, Register, logOut, userUpdate } from "../controllers/user.controller.js";

import {Router} from "express"

const router = Router()
// User authentication routes
router.post("/login", login);
router.post("/register", Register);
router.post("/logout", logOut);

// User update route
router.put("/update", userUpdate);

export default router;
