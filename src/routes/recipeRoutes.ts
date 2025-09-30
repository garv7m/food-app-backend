import express from 'express'
import { getAllRecipes } from '../controllers/recipeController.ts'
import { authenticateToken } from '../middlewares/authMiddleware.ts'

const router = express.Router()

router.get('/', authenticateToken, getAllRecipes)

export default router
