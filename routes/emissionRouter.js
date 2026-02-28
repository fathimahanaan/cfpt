import { Router } from "express";
import { authenticateUser } from "../middleware/authenticationMiddleware.js";
import { getEnergyOptions, getFoodOptions, getVehicleOptions } from "../controllers/emissionController.js";
 

const router = Router();
 
router.get("/energyoptions",authenticateUser,getEnergyOptions);
router.get("/foodoptions", authenticateUser, getFoodOptions);
router.get("/vehicleoptions", authenticateUser, getVehicleOptions);
export default router;
