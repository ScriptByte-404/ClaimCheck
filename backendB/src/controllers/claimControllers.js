import { AppError } from "../utils/AppError.js";
import { editClaim, findClaim, insertClaim, listClaims, removeClaim } from "../models/claimModel.js";

const validId = (value) => /^\d+$/.test(value) && Number(value) > 0;
const validAmount = (value) => Number.isFinite(Number(value)) && Number(value) > 0;

export async function getClaims(req, res) {
  res.json({ claims: await listClaims(req.user) });
}

export async function getClaimById(req, res) {
  if (!validId(req.params.id)) throw new AppError("Invalid claim ID", 400);
  const claim = await findClaim(Number(req.params.id));
  if (!claim || (req.user.role === "consumer" && claim.user_id !== req.user.id)) throw new AppError("Claim not found", 404);
  res.json({ claim });
}

export async function createClaim(req, res) {
  const { crop, description, amount } = req.body ?? {};
  if (typeof crop !== "string" || crop.trim().length < 2 || typeof description !== "string" || !description.trim() || !validAmount(amount)) {
    throw new AppError("Provide a crop, description, and positive amount", 400);
  }
  const claim = await insertClaim({ userId: req.user.id, crop: crop.trim(), description: description.trim(), amount: Number(amount) });
  res.status(201).json({ claim });
}

export async function updateClaim(req, res) {
  if (!validId(req.params.id)) throw new AppError("Invalid claim ID", 400);
  const claim = await findClaim(Number(req.params.id));
  if (!claim || (req.user.role === "consumer" && claim.user_id !== req.user.id)) throw new AppError("Claim not found", 404);
  const { crop, description, amount, status } = req.body ?? {};
  if (req.user.role === "farmer" && (crop !== undefined || description !== undefined || amount !== undefined || status === undefined)) {
    throw new AppError("Farmers may only approve or reject claims", 403);
  }
  if (req.user.role === "consumer" && status !== undefined) throw new AppError("Consumers cannot change claim status", 403);
  if (status !== undefined && !["Pending", "Approved", "Rejected"].includes(status)) throw new AppError("Invalid claim status", 400);
  if (crop !== undefined && (typeof crop !== "string" || crop.trim().length < 2)) throw new AppError("Crop must be at least 2 characters", 400);
  if (description !== undefined && (typeof description !== "string" || !description.trim())) throw new AppError("Description is required", 400);
  if (amount !== undefined && !validAmount(amount)) throw new AppError("Amount must be greater than zero", 400);
  const fields = req.user.role === "consumer" ? { crop, description, amount } : { crop, description, amount, status };
  res.json({ claim: await editClaim(claim.id, fields) });
}

export async function deleteClaim(req, res) {
  if (!validId(req.params.id)) throw new AppError("Invalid claim ID", 400);
  const claim = await findClaim(Number(req.params.id));
  if (!claim || (req.user.role !== "admin" && claim.user_id !== req.user.id)) throw new AppError("Claim not found", 404);
  res.json({ message: "Claim deleted", claim: await removeClaim(claim.id) });
}
