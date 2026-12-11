export const jurisdictionProfiles = [
  { id: 'US', label: 'United States', region: 'Federal + state', status: 'profile_required' },
  { id: 'UK-ENG', label: 'United Kingdom — England', region: 'England', status: 'profile_required' },
  { id: 'UK-SCT', label: 'United Kingdom — Scotland', region: 'Scotland', status: 'profile_required' },
  { id: 'UK-WLS', label: 'United Kingdom — Wales', region: 'Wales', status: 'profile_required' },
  { id: 'UK-NIR', label: 'United Kingdom — Northern Ireland', region: 'Northern Ireland', status: 'profile_required' },
  { id: 'CA', label: 'Canada', region: 'Federal + province/territory', status: 'profile_required' },
  { id: 'GH', label: 'Ghana', region: 'National + facility', status: 'profile_required' },
  { id: 'NG', label: 'Nigeria', region: 'National + facility', status: 'profile_required' },
  { id: 'KE', label: 'Kenya', region: 'National + facility', status: 'profile_required' },
  { id: 'ZA', label: 'South Africa', region: 'National + provincial/facility', status: 'profile_required' },
  { id: 'UG', label: 'Uganda', region: 'National + facility', status: 'profile_required' },
  { id: 'TZ', label: 'Tanzania', region: 'National + facility', status: 'profile_required' },
  { id: 'AU', label: 'Australia', region: 'National + state/territory', status: 'profile_required' },
  { id: 'NZ', label: 'New Zealand', region: 'National + facility', status: 'profile_required' },
  { id: 'OTHER', label: 'Other / not listed', region: 'Unmapped jurisdiction', status: 'profile_required' }
];

export function getJurisdictionProfile(id) {
  return jurisdictionProfiles.find(profile => profile.id === id) || jurisdictionProfiles[0];
}
