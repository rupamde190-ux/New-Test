import * as XLSX from 'xlsx';
import * as path from 'path';
import * as fs from 'fs';

// Workbook lives in the project root (one level above utils/)
const EXCEL_FILE = path.resolve(__dirname, '..', 'application-test-data.xlsx');

export function readTable<T = any>(
    sheetName: string,
    headerRow: number
): T[] {
    if (!fs.existsSync(EXCEL_FILE)) {
        throw new Error(`Excel file not found: ${EXCEL_FILE}`);
    }

    const workbook = XLSX.readFile(EXCEL_FILE);
    const sheet = workbook.Sheets[sheetName];

    if (!sheet) {
        throw new Error(`Sheet "${sheetName}" not found.`);
    }

    return XLSX.utils.sheet_to_json<T>(sheet, {
        range: headerRow - 1,
        defval: '',
        blankrows: false
    });
}

export function toBool(value: any): boolean {
    if (typeof value === 'boolean') {
        return value;
    }

    return ['true', 'yes', '1', 'y'].includes(
        String(value).trim().toLowerCase()
    );
}