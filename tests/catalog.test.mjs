import {test} from 'node:test';
import assert from 'node:assert/strict';
import {demoFilms,filterFilms,playbackSource} from '../lib/catalog.mjs';
test('catalog filters by genre and search',()=>{assert.equal(filterFilms(demoFilms,'Animation','bunny',false,[]).length,1);assert.equal(filterFilms(demoFilms,'Tous','unknown',false,[]).length,0)});
test('watchlist works independently of search',()=>{assert.deepEqual(filterFilms(demoFilms,'Tous','',true,['sintel']).map(f=>f.slug),['sintel'])});
test('Mux and MP4 playback sources',()=>{assert.equal(playbackSource({mux_playback_id:'abc'}),'https://stream.mux.com/abc.m3u8');assert.equal(playbackSource({video_url:'https://example.org/demo.mp4'}),'https://example.org/demo.mp4')});