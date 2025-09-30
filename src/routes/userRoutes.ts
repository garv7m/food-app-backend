import express from 'express'
import { getUsers, createUser, updateUser, deleteUser, getUserFavourites, toggleFavourite, getUserById } from '../controllers/userController.ts'
import { authenticateToken } from '../middlewares/authMiddleware.ts'
import { validateDto } from '../middlewares/validateDto.ts'
import { RegisterDto, UpdateUserDto } from '../dtos/userDtos.ts'

const router = express.Router()

router.get('/', authenticateToken, getUsers)
router.put('/', authenticateToken, validateDto(RegisterDto), createUser)
router.get('/:id', authenticateToken, getUserById)
router.patch('/:id', authenticateToken, validateDto(UpdateUserDto), updateUser)
router.delete('/:id', authenticateToken, deleteUser)

router.get('/:id/favourites', authenticateToken, getUserFavourites)
router.post('/:id/favourites/:recipeId/toggle', authenticateToken, toggleFavourite)

export default router
