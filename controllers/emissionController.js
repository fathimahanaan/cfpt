import Energy from "../models/EnergyModel.js";

import { NotFoundError } from "../error/customErrors.js";
import Food from "../models/FoodModel.js";
import Vehicle from "../models/VehicleModel.js";

// -----------------------------
// GET FOOD OPTIONS
// -----------------------------
//list of unique food products.
 export const getFoodOptions = async (req,res)=> {
  const food = await Food.find();
   if (!food) throw new NotFoundError("Food data is not found");

   const options = {
    activities: [...new Set(food.map(v=> v.foodProduct
))],
   }
   res.status(200).json(options);
}

// -----------------------------
// GET ENERGY OPTIONS
// -----------------------------
export const getEnergyOptions = async (req, res) => {
  const energy = await Energy.find();

  if (!energy.length) throw new NotFoundError("Energy data not found");

  const options = {
    activities: [...new Set(energy.map((options) => options.Activity))],
    units: [...new Set(energy.map((options) => options.Unit))],
  };

  res.status(200).json(options);
};

// -----------------------------
// GET VEHICLE OPTIONS
// -----------------------------

//Returns vehicle options (types, fuels, units) based on activity filter.
export const getVehicleOptions = async (req, res) => {
  const { activity } = req.query;

  const allVehicles = await Vehicle.find();
  if (!allVehicles.length) throw new NotFoundError("Vehicle data not found");

  const filteredVehicles = activity
    ? allVehicles.filter((vehicle) =>
        vehicle.activity?.trim().toLowerCase() === activity?.trim().toLowerCase()
      )
    : allVehicles;

  const options = {
    activities: [...new Set(allVehicles.map((vehicle) => vehicle.activity))],
    types: [...new Set(filteredVehicles.map((vehicle) => vehicle.type))],
    fuels: [...new Set(filteredVehicles.map((vehicle) => vehicle.fuel))],
    units: [...new Set(filteredVehicles.map((vehicle) => vehicle.unit))],
  };

  res.status(200).json(options);
};


//sghjdfbg