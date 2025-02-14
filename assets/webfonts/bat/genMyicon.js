const fs = require('fs');
const svg2ttf = require('svg2ttf');
const ttf2woff2 = require('ttf2woff2');

const svgFont = fs.readFileSync('bat/myicon.svg');
const ttfFont = svg2ttf(svgFont.toString(), {});
const woff2Font = ttf2woff2(ttfFont.buffer);
fs.writeFileSync('myicon.tff', Buffer.from(ttfFont));
fs.writeFileSync('myicon.woff2', Buffer.from(woff2Font));
