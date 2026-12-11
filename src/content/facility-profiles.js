// No facility profiles are approved yet. Add records only after governance verification.
export const facilityProfiles = [];

export function getFacilityProfile(id) {
  if (!id) return null;
  return facilityProfiles.find(profile => profile.id === id) || null;
}
