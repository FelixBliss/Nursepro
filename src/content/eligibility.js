import { getJurisdictionProfile } from './jurisdictions.js';

const isFutureDate = (value, now) => {
  if (typeof value !== 'string' || !value.trim()) return false;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.getTime() > now.getTime();
};

/**
 * Fail-closed publication gate. An approved clinical review alone is not enough:
 * the selected jurisdiction, subregion (where required), facility overlay and
 * review currency must all match the content record.
 */
export function evaluateContentEligibility(item, {
  jurisdictionId,
  subregionId = '',
  facilityId = '',
  now = new Date()
} = {}) {
  const profile = getJurisdictionProfile(jurisdictionId);
  const reasons = [];

  if (!jurisdictionId || profile.id !== jurisdictionId) reasons.push('Select a recognized practice jurisdiction.');
  if (profile.status !== 'active') reasons.push('The selected jurisdiction profile is not yet clinically configured.');
  if (!item || item.review?.status !== 'approved') reasons.push('The content has not completed clinical approval.');

  const availability = item?.availability;
  if (!availability || availability.status !== 'approved') {
    reasons.push('No approved jurisdiction-specific availability record exists.');
  } else {
    const jurisdictions = Array.isArray(availability.jurisdictions) ? availability.jurisdictions : [];
    if (!jurisdictions.includes(profile.id) && !(jurisdictions.includes('GLOBAL') && availability.globalCoreApproved === true)) {
      reasons.push('This content is not approved for the selected jurisdiction.');
    }
    const requiredSubregions = Array.isArray(availability.subregions) ? availability.subregions : [];
    if (requiredSubregions.length && (!subregionId || !requiredSubregions.includes(subregionId))) {
      reasons.push('The selected state, province, territory or nation is not covered by this approval.');
    }
    if (availability.facilityRequired === true) {
      const facilities = Array.isArray(availability.facilityIds) ? availability.facilityIds : [];
      if (!facilityId || !facilities.includes(facilityId)) reasons.push('A matching approved facility policy/device overlay is required.');
    }
  }

  if (!isFutureDate(item?.review?.nextReviewAt, now)) {
    reasons.push('The clinical review is missing, expired or due for renewal.');
  }

  return { eligible: reasons.length === 0, reasons, jurisdiction: profile };
}

export function filterEligibleContent(items, context) {
  return items.filter(item => evaluateContentEligibility(item, context).eligible);
}
