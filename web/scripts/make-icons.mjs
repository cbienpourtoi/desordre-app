// Génère les icônes PNG de la PWA, sans dépendance (zlib de Node).
// Lancé automatiquement avant chaque build (script « prebuild »).
import { deflateSync } from 'node:zlib';
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'static');

const BG = [18, 16, 20];
const PINK = [215, 127, 179];

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
	let c = n;
	for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
	return c >>> 0;
});

function crc32(buf) {
	let c = 0xffffffff;
	for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
	return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
	const len = Buffer.alloc(4);
	len.writeUInt32BE(data.length);
	const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
	const crc = Buffer.alloc(4);
	crc.writeUInt32BE(crc32(body));
	return Buffer.concat([len, body, crc]);
}

/** Proportion d'un pixel couverte par la forme (suréchantillonnage 4×4). */
function coverage(x, y, inside) {
	let hits = 0;
	for (let i = 0; i < 4; i++) {
		for (let j = 0; j < 4; j++) {
			if (inside(x + (i + 0.5) / 4, y + (j + 0.5) / 4)) hits++;
		}
	}
	return hits / 16;
}

/**
 * Un disque rose avec un croissant sombre (comme l'icône « Maintenant »).
 * @param {number} size
 * @param {number} radiusRatio  rayon du disque / taille (plus petit pour l'icône « maskable »)
 */
function makeIcon(size, radiusRatio) {
	const c = size / 2;
	const r = size * radiusRatio;
	const disc = (x, y) => (x - c) ** 2 + (y - c) ** 2 <= r * r;
	const bite = (x, y) => (x - (c + r * 0.45)) ** 2 + (y - (c - r * 0.25)) ** 2 <= (r * 0.72) ** 2;
	const shape = (x, y) => disc(x, y) && !bite(x, y);

	const rows = [];
	for (let y = 0; y < size; y++) {
		const row = Buffer.alloc(1 + size * 3); // filtre 0 + RGB
		for (let x = 0; x < size; x++) {
			const a = coverage(x, y, shape);
			for (let k = 0; k < 3; k++) {
				row[1 + x * 3 + k] = Math.round(BG[k] * (1 - a) + PINK[k] * a);
			}
		}
		rows.push(row);
	}

	const ihdr = Buffer.alloc(13);
	ihdr.writeUInt32BE(size, 0);
	ihdr.writeUInt32BE(size, 4);
	ihdr[8] = 8; // 8 bits par canal
	ihdr[9] = 2; // RGB
	return Buffer.concat([
		Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
		chunk('IHDR', ihdr),
		chunk('IDAT', deflateSync(Buffer.concat(rows))),
		chunk('IEND', Buffer.alloc(0))
	]);
}

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'icon-192.png'), makeIcon(192, 0.38));
writeFileSync(join(OUT, 'icon-512.png'), makeIcon(512, 0.32)); // marge pour « maskable »
writeFileSync(join(OUT, 'apple-touch-icon.png'), makeIcon(180, 0.38));
console.log('Icônes générées dans web/static/');
