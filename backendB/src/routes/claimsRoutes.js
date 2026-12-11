import { Router } from "express";
import {
  getClaims,
  getClaimById,
  createClaim,
  updateClaim,
  deleteClaim,
} from "../controllers/claimControllers.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

// All claim routes are protected
router.use(protect);

router.get("/", getClaims);
router.get("/:id", getClaimById);
router.post("/", createClaim);
router.put("/:id", updateClaim);
router.delete("/:id", deleteClaim);

export default router;