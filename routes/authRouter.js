import { Router } from "express";
import {
  getAllUser,
  loginUser,
  logout,
  registerUser,
  removeUser,
} from "../controllers/authController.js";
import {
  validateLoginInput,
  validateRegisterInput,
} from "../middleware/validationMiddleware.js";
import { authenticateUser, isAdmin } from "../middleware/authenticationMiddleware.js";
 

const router = Router();

router.post("/register",validateRegisterInput,  registerUser);
router.post("/login", validateLoginInput, loginUser);
router.post("/logout", logout);
router.get("/getUsers", authenticateUser, isAdmin, getAllUser);
router.delete("/users/:id",authenticateUser,isAdmin, removeUser);

export default router;

 
