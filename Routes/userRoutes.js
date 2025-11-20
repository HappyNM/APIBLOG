import express from 'express';
import { getAllUsers, getOneUser, updateUser, deleteUser } from '../controllers/userController.js';
import multer from 'multer';
import upload from '../multerconfig.js';

const router = express.Router();

router.get('/', getAllUsers);
router.get('/:id', getOneUser);
router.put('/:id', upload.single("profilePicture"), updateUser);
router.delete('/:id', deleteUser);

export default router;