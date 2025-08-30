import express from "express";
import type { Request, Response } from "express";
import { statesAndCapitals } from "../data/indianStates.js";
import { indianDistricts } from "../data/indianCities.js";
const app = express();
const port = 3000;

app.get("/states", (req: Request, res: Response) => {
  res.json(statesAndCapitals);
});

app.get("/districts/:state", (req: Request, res: Response) => {
  const stateName = req.params.state;

  // Ensure stateName is defined before proceeding
  if (!stateName) {
    res.status(400).json({ message: "State name parameter is required" });
    return;
  }

  // Search for the state in the data
  const stateData =
    indianDistricts &&
    indianDistricts[0] &&
    indianDistricts[0].states &&
    indianDistricts[0].states.find(
      (state) => state.state.toLowerCase() === stateName.toLowerCase()
    );

  // If state found, return districts, else return an error message
  if (stateData) {
    res.json({
      state: stateData.state,
      districts: stateData.districts,
    });
  } else {
    const utData =
      indianDistricts[0]?.union_territories &&
      indianDistricts[0]?.union_territories.find(
        (ut) => ut.ut.toLowerCase() === stateName.toLowerCase()
      );
    if (utData) {
      res.json({
        unionTerritory: utData.ut,
        districts: utData.districts,
      });
    } else {
      res.status(404).json({ message: "State or Union Territory not found" });
    }
  }
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
