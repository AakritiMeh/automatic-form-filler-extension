// export function validateProfile(profile) {
//   if (!profile.name || !profile.email) return false;
//   if (!Array.isArray(profile.codingProfiles)) return false;
//   return true;
// }

export function validateProfile(profile) {
  if (!profile || typeof profile !== "object") return false;
  if (!profile.name || !profile.email) return false;
  if (!Array.isArray(profile.codingProfiles)) return false;
  if (profile.codingProfiles.filter(Boolean).length === 0) return false;
  return true;
}
