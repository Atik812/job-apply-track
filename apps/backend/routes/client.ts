import { Router } from "express";
import { Role } from "@repo/db";

import { authMiddleware } from "../middleware/authMiddleware";
import { roleMiddleware } from "../middleware/roleMiddleware";

const router = Router();

router.use(authMiddleware);
router.use(roleMiddleware(Role.CLIENT));

router.get("/test", (req, res) => {
    return res.status(200).json({
        message: "Welcome to the CLIENT dashboard",
        user: req.user
    });
});

export default router;