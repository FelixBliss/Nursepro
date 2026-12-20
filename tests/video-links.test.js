import test from 'node:test';
import assert from 'node:assert/strict';
import { buildVideoPlayerUrl, getVideoEmbedUrl } from '../src/platform/video-links.js';

test('uses an official Vimeo player URL for Vimeo resources', () => {
  assert.equal(getVideoEmbedUrl({ url: 'https://vimeo.com/434716317' }), 'https://player.vimeo.com/video/434716317');
});

test('uses an official YouTube privacy-enhanced player for watch links', () => {
  assert.equal(getVideoEmbedUrl({ url: 'https://www.youtube.com/watch?v=pZxq6oroGhk' }), 'https://www.youtube-nocookie.com/embed/pZxq6oroGhk');
});

test('preserves an explicitly supplied official provider embed URL', () => {
  assert.equal(getVideoEmbedUrl({ url: 'https://vimeo.com/802759372', embedUrl: 'https://player.vimeo.com/video/802759372' }), 'https://player.vimeo.com/video/802759372');
});

test('rejects unsupported providers and unsafe schemes', () => {
  assert.equal(getVideoEmbedUrl({ url: 'https://example.com/video/1' }), null);
  assert.equal(getVideoEmbedUrl({ url: 'javascript:alert(1)' }), null);
});

test('creates inline playback URLs with privacy-friendly provider settings', () => {
  const url = new URL(buildVideoPlayerUrl({ url: 'https://vimeo.com/802759372' }));
  assert.equal(url.hostname, 'player.vimeo.com');
  assert.equal(url.searchParams.get('playsinline'), '1');
  assert.equal(url.searchParams.get('autoplay'), '1');
  assert.equal(url.searchParams.get('dnt'), '1');
});
