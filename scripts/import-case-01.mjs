import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { extname, resolve } from 'node:path';

const sourcePath = process.argv[2];
if (!sourcePath) throw new Error('Usage: node scripts/import-case-01.mjs <source.txt>');
const source = await readFile(sourcePath, 'utf8');
const imageTags = [...source.matchAll(/<img\b[^>]*\bsrc="([^"]+)"[^>]*>/g)];
const imageUrls = imageTags.map((match) => match[1]);
const imageDir = resolve('public/images/case-01-document');
await mkdir(imageDir, { recursive: true });

let cursor = 0;
async function downloadNext() {
    while (cursor < imageUrls.length) {
        const index = cursor++;
        const extension = extname(new URL(imageUrls[index]).pathname) || '.png';
        const filename = `image-${String(index + 1).padStart(2, '0')}${extension}`;
        const response = await fetch(imageUrls[index]);
        if (!response.ok) throw new Error(`${filename}: HTTP ${response.status}`);
        await writeFile(resolve(imageDir, filename), Buffer.from(await response.arrayBuffer()));
    }
}
await Promise.all(Array.from({ length: 5 }, () => downloadNext()));

let imageIndex = 0;
const prepared = source.replace(/<img\b[^>]*\bsrc="([^"]+)"[^>]*>/g, () => `\n@@IMAGE_${++imageIndex}@@\n`);
const chapters = [];
let chapter = null;
let paragraph = [];

function clean(text) {
    return text.replace(/<[^>]+>/g, '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
}
function flushParagraph() {
    const value = clean(paragraph.join(' '));
    if (value && chapter) chapter.blocks.push({ type: 'paragraph', text: value });
    paragraph = [];
}

for (const rawLine of prepared.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) { flushParagraph(); continue; }
    const image = line.match(/^(?:#\s*)?@@IMAGE_(\d+)@@$/);
    if (image) {
        flushParagraph();
        const number = Number(image[1]);
        const extension = extname(new URL(imageUrls[number - 1]).pathname) || '.png';
        chapter?.blocks.push({ type: 'image', src: `/images/case-01-document/image-${String(number).padStart(2, '0')}${extension}`, alt: `${chapter.title} · 设计图 ${number}` });
        continue;
    }
    const major = line.match(/^#\s+(.+)$/);
    if (major) {
        flushParagraph();
        chapter = { title: clean(major[1]), blocks: [] };
        chapters.push(chapter);
        continue;
    }
    const minor = line.match(/^##\s+(.+)$/);
    if (minor) {
        flushParagraph();
        chapter?.blocks.push({ type: 'subheading', text: clean(minor[1]) });
        continue;
    }
    if (clean(line) && clean(line) !== '#') paragraph.push(line);
}
flushParagraph();

await mkdir(resolve('src/content'), { recursive: true });
await writeFile(resolve('src/content/case-01.json'), JSON.stringify(chapters, null, 2) + '\n', 'utf8');
console.log(`Imported ${chapters.length} chapters and ${imageIndex} images.`);
