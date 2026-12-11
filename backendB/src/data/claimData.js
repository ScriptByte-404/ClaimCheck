// In-memory storage for claims
export const claims = [];

let nxtId = 1;

export function generateClaimId() {
  return nxtId++;
}

// Helper to get claims by user_id
export function getClaimsByUser(userId) {
  return claims.filter(c => c.user_id === userId);
}