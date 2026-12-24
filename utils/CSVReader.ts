import * as path from 'path';
import * as fs from 'fs';

/**
 * Reads a CSV file into an array of row objects keyed by the header row.
 * All values are returned as strings. The file name is resolved against
 * an absolute path, the Playwright project folder, or its parent folder.
 * No external dependencies: handles quoted fields, escaped quotes ("")
 * and commas/newlines inside quotes.
 */
export function readCsv<T = Record<string, string>>(fileName: string): T[] {
    const candidates = path.isAbsolute(fileName)
        ? [fileName]
        : [
              path.resolve(process.cwd(), fileName),
              path.resolve(__dirname, '..', fileName),
              path.resolve(__dirname, '..', '..', fileName),
          ];

    const filePath = candidates.find((p) => fs.existsSync(p));
    if (!filePath) {
        throw new Error(`CSV file not found. Looked in:\n${candidates.join('\n')}`);
    }

    const text = fs.readFileSync(filePath, 'utf8').replace(/^﻿/, '');
    const records = parseCsv(text).filter((r) => r.some((cell) => cell.trim() !== ''));
    if (!records.length) {
        return [];
    }

    const headers = records[0].map((h) => h.trim());
    return records.slice(1).map((cells) => {
        const obj: Record<string, string> = {};
        headers.forEach((h, i) => (obj[h] = cells[i] ?? ''));
        return obj as T;
    });
}

function parseCsv(text: string): string[][] {
    const rows: string[][] = [];
    let row: string[] = [];
    let field = '';
    let inQuotes = false;

    for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (inQuotes) {
            if (c === '"') {
                if (text[i + 1] === '"') {
                    field += '"';
                    i++;
                } else {
                    inQuotes = false;
                }
            } else {
                field += c;
            }
        } else if (c === '"') {
            inQuotes = true;
        } else if (c === ',') {
            row.push(field);
            field = '';
        } else if (c === '\n' || c === '\r') {
            if (c === '\r' && text[i + 1] === '\n') i++;
            row.push(field);
            rows.push(row);
            row = [];
            field = '';
        } else {
            field += c;
        }
    }
    if (field !== '' || row.length) {
        row.push(field);
        rows.push(row);
    }
    return rows;
}

export function toBool(value: any): boolean {
    if (typeof value === 'boolean') {
        return value;
    }

    return ['true', 'yes', '1', 'y'].includes(String(value).trim().toLowerCase());
}
