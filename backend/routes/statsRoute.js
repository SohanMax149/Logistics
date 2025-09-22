import express from "express";
import { getStatsOverview } from "../controllers/statsController.js";

const statsRouter = express.Router();
statsRouter.get("/overview", getStatsOverview);

export default statsRouter;