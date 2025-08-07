import express from "express";

import { sign , getall} from "../controllers/signControllers.js";
import { singleid } from "../controllers/signControllers.js";
import { Updated } from "../controllers/signControllers.js";
import { deleted } from "../controllers/signControllers.js";

import { loguser } from "../controllers/logControllers.js";



const routers = express.Router();

routers.post("/sign",sign);
routers.get("/getall",getall);
routers.get("/getbyid/:id",singleid);
routers.put("/update/:id",Updated);
routers.delete("/delete/:id",deleted);

routers.post("/log",loguser);




export default routers