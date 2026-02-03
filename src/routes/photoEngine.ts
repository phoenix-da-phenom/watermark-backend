import express from "express"
import { uploadHandler } from "../controller/imageProcess";

const router = express.Router();

//DECLARE ROUTES
router.post("/upload", uploadHandler);


export default router



