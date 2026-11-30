import { readFile, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const sourcePath = process.argv[2];
if (!sourcePath) throw new Error('Usage: node scripts/import-case-03.mjs <source.txt>');

const source = await readFile(sourcePath, 'utf8');
const start = source.indexOf('# 摘要');
if (start < 0) throw new Error('Article summary heading not found');

const imageMatches = [...source.slice(start).matchAll(/<img\b[^>]*\bsrc="([^"]+)"[^>]*>/g)];
const imageUrls = imageMatches.map((match) => match[1]);
const imageDir = path.resolve('public/images/case-03');
await mkdir(imageDir, { recursive: true });

let cursor = 0;
async function downloadNext() {
    while (cursor < imageUrls.length) {
        const index = cursor++;
        const url = imageUrls[index];
        const ext = path.extname(new URL(url).pathname) || '.png';
        const fileName = `image-${String(index + 1).padStart(2, '0')}${ext}`;
        const response = await fetch(url);
        if (!response.ok) throw new Error(`Image ${index + 1}: HTTP ${response.status}`);
        await writeFile(path.join(imageDir, fileName), Buffer.from(await response.arrayBuffer()));
    }
}
await Promise.all(Array.from({ length: 6 }, () => downloadNext()));

let imageIndex = 0;
const markdown = source.slice(start)
    .replace(/<img\b[^>]*\bsrc="([^"]+)"[^>]*>/g, () => {
        imageIndex += 1;
        const ext = path.extname(new URL(imageUrls[imageIndex - 1]).pathname) || '.png';
        return `\n\n![造价软件产品升级设计图 ${imageIndex}](/images/case-03/image-${String(imageIndex).padStart(2, '0')}${ext})\n\n`;
    })
    .replace(/<br\s*\/?\s*>/gi, '；')
    .replace(/<\/?(?:font|span|div|p|strong|em)\b[^>]*>/gi, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/\n{4,}/g, '\n\n\n')
    .trim();

await mkdir(path.resolve('src/content'), { recursive: true });
await writeFile(path.resolve('src/content/case-03.md'), `${markdown}\n`, 'utf8');
console.log(`Imported ${markdown.length} characters and ${imageIndex} local images.`);
