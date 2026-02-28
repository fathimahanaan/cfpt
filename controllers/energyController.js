import Energy from "../models/EnergyModel.js";

import { NotFoundError } from "../error/customErrors.js";

export const getAllEnergyData = async (req, res) => {
  const energies = await Energy.find();
  if (!energies) throw new NotFoundError("Energy data not found");
  res.status(200).json(energies);
};

 
export const getSingleEnergyData = async (req, res) => {
  const { id } = req.params;
  const energy = await Energy.findById(id);
  if (!energy) throw new NotFoundError("data not found");
  res.status(200).json(energy);
};

 

export const getEnergyOptions = async (req, res) => {
  const energy = await Energy.find();

  if (!energy.length) 
    throw new NotFoundError("Energy data not found");
  

  const options = {
    activities: [...new Set(energy.map(options => options.Activity))],
    units: [...new Set(energy.map(options => options.Unit))],
  };

  res.status(200).json(options);
};


 