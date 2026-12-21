import test from 'node:test';
import assert from 'node:assert/strict';
import { jurisdictionProfiles, getJurisdictionProfile } from '../src/content/jurisdictions.js';
import { videoResourceCandidates } from '../src/content/video-resources.js';

test('international practice locations are unique and explicitly require local review', () => {
  const ids = jurisdictionProfiles.map(profile => profile.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const profile of jurisdictionProfiles) {
    assert.ok(profile.label);
    assert.ok(profile.region);
    assert.equal(profile.status, 'profile_required');
  }
});

test('unknown jurisdiction falls back to a visible selectable profile', () => {
  assert.equal(getJurisdictionProfile('not-a-country').id, jurisdictionProfiles[0].id);
});

test('video candidates remain clinically unapproved; verified and explicitly trialled players are handled separately', () => {
  assert.ok(videoResourceCandidates.length >= 1);
  for (const resource of videoResourceCandidates) {
    assert.ok(resource.title);
    assert.ok(resource.publisher);
    assert.ok(['Basic', 'Advanced'].includes(resource.track));
    assert.ok(/^https:\/\//.test(resource.url));
    assert.equal(resource.status, 'editorial_review_required');
    assert.ok(resource.note);
    if (resource.embedVerified === true) {
      assert.match(resource.embedUrl, /^https:\/\/(www\.(youtube\.com|youtube-nocookie\.com)\/embed\/|player\.vimeo\.com\/video\/)/);
      assert.match(resource.embedCheckedAt, /^\d{4}-\d{2}-\d{2}$/);
    } else if (resource.embedUrl) {
      assert.match(resource.embedUrl, /^https:\/\/(www\.)?(youtube\.com|youtube-nocookie\.com|player\.vimeo\.com)\//);
      assert.notEqual(resource.embedVerified, true, 'unverified player URLs must remain external-only');
    } else {
      assert.notEqual(resource.embedVerified, true, 'unverified resources must never be marked verified');
    }
  }
});
