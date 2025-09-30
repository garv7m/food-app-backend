import express from 'express'
import { register, login } from '../controllers/authController.ts'
import { validateDto } from '../middlewares/validateDto.ts'
import { RegisterDto, LoginDto } from '../dtos/authDtos.ts'

const router = express.Router()

router.post('/register', validateDto(RegisterDto), register)

router.post('/login', validateDto(LoginDto), login)
export default router
