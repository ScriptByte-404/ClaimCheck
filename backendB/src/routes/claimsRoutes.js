import { Router } from "express";
import {
  getClaims,
  getClaimById,
  createClaim,
  updateClaim,
  deleteClaim,
} from "../controllers/claimControllers.js";
import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

const router = Router();

// All claim routes are protected
router.use(protect);

router.get("/", getClaims);
router.get("/:id", getClaimById);
router.post("/", allowRoles("consumer", "admin"), createClaim);
router.put("/:id", allowRoles("consumer", "farmer", "admin"), updateClaim);
router.delete("/:id", allowRoles("consumer", "admin"), deleteClaim);

export default router;
