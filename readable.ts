// Readable source for the Tiny RLE entry (main.ts is the golfed form of this).
// Run-length encodes each line of the single test case in /input/<id>.in
// and writes the answers to /output/<id>.out.
const fs = require('fs');

const inputDir = '/input';
const outputDir = '/output';

// The rules give exactly one <id>.in file per run.
const fileName = fs.readdirSync(inputDir)[0];
const text = fs.readFileSync(inputDir + '/' + fileName, 'utf8');

// Line 1 is the count T; the answers are the encodings of the lines after it.
const firstBreak = text.indexOf('\n');
const body = text.slice(firstBreak + 1);

// A run never crosses a line break ('.' does not match '\n'), so one
// pass over the whole body encodes every line in order.
function encode(body) {
  return body.replace(/(.)\1*/g, (match, ch) => match.length + ch);
}

const encoded = encode(body);

fs.writeFileSync(outputDir + '/' + fileName.replace('.in', '.out'), encoded);
