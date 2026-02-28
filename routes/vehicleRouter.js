import { Router } from "express";
import {
  getAllVehicleData,
  getSingleVehicleData,
  getVehicleOptions,
} from "../controllers/vehicleController.js";
import { authenticateUser } from "../middleware/authenticationMiddleware.js";

const router = Router();

router.get("/", authenticateUser, getAllVehicleData);
router.get("/option", authenticateUser, getVehicleOptions);
router.get("/:id", authenticateUser, getSingleVehicleData);

export default router;
