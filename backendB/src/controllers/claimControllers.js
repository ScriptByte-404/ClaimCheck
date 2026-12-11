import { claims, generateClaimId, getClaimsByUser } from "../data/claimData.js";

// Get all claims for the current user
export function getClaims(req, res) {
  const userId = req.user.id;
  const userClaims = getClaimsByUser(userId);
  res.json({ claims: userClaims });
}

// Get a single claim by ID (must belong to the user)
export function getClaimById(req, res) {
  const userId = req.user.id;
  const claimId = Number(req.params.id);

  const claim = claims.find(c => c.id === claimId && c.user_id === userId);

  if (!claim) {
    return res.status(404).json({ message: "Claim not found" });
  }

  res.json({ claim });
}

// Create a new claim
export function createClaim(req, res) {
  const userId = req.user.id;
  const { crop, description, amount } = req.body;

  if (!crop || !description || !amount) {
    return res.status(400).json({ message: "Crop, description, and amount are required" });
  }

  const newClaim = {
    id: generateClaimId(),
    user_id: userId,
    crop,
    description,
    amount: Number(amount),
    status: "Pending",
    created_at: new Date().toISOString()
  };

  claims.push(newClaim);
  res.status(201).json({ claim: newClaim });
}

// Update a claim (owner only)
export function updateClaim(req, res) {
  const userId = req.user.id;
  const claimId = Number(req.params.id);
  const { description, amount } = req.body;

  const claim = claims.find(c => c.id === claimId && c.user_id === userId);

  if (!claim) {
    return res.status(404).json({ message: "Claim not found" });
  }

  if (description !== undefined) claim.description = description;
  if (amount !== undefined) claim.amount = Number(amount);

  res.json({ claim });
}

// Delete a claim (owner only)
export function deleteClaim(req, res) {
  const userId = req.user.id;
  const claimId = Number(req.params.id);

  const index = claims.findIndex(c => c.id === claimId && c.user_id === userId);

  if (index === -1) {
    return res.status(404).json({ message: "Claim not found" });
  }

  const removed = claims.splice(index, 1)[0];
  res.json({ message: "Claim deleted", claim: removed });
}