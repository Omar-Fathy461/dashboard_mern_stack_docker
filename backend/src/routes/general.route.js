import express from 'express';
import { createUser, deleteUser, getUser, getDashboardStates } from '../controllers/general.controller.js';
const router = express.Router();

router.route('/users')
    .post(createUser)

router.route('/users/:id')
    .get(getUser)
    .delete(deleteUser);

router
    .get("/dashboard", getDashboardStates)

export default router;