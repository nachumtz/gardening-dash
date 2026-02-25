import Papa from 'papaparse';
import * as XLSX from 'xlsx';

export async function loadFile(file: File): Promise<Record<string, string>[]> {
    return new Promise((resolve, reject) => {
        const filename = file.name.toLowerCase();

        if (filename.endsWith('.csv')) {
            Papa.parse(file, {
                header: true,
                skipEmptyLines: true,
                complete: (results) => {
                    resolve(results.data as Record<string, string>[]);
                },
                error: (error) => {
                    reject(new Error(error.message));
                }
            });
        } else if (filename.endsWith('.xlsx') || filename.endsWith('.xls')) {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const data = e.target?.result;
                    const workbook = XLSX.read(data, { type: 'array' });
                    const sheetName = workbook.SheetNames[0];
                    const sheet = workbook.Sheets[sheetName];
                    // Use format option 'raw: false' to ensure dates strings, etc...
                    // Alternatively, simply converting everything to string.
                    const json = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: '', raw: false });

                    const stringified = json.map(row => {
                        const newRow: Record<string, string> = {};
                        for (const key in row) {
                            newRow[key] = String(row[key]);
                        }
                        return newRow;
                    });

                    resolve(stringified);
                } catch (error) {
                    reject(error instanceof Error ? error : new Error(String(error)));
                }
            };
            reader.onerror = () => reject(new Error("שגיאה בקריאת הקובץ"));
            reader.readAsArrayBuffer(file);
        } else {
            reject(new Error("קובץ לא נתמך"));
        }
    });
}
