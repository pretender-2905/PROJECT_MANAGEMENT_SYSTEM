import express from 'express'
import { validateUser } from '../middlewares/wordCountValidator.js';
import { signup } from '../controllers/authController.js';


const router = express.Router();

router.post("/signup", validateUser, signup);

export default router;