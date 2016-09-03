import { parse } from "csv-parse";
async function parseCSV(fileBuffer: Buffer): Promise<any[]> {
    return new Promise((resolve, reject) => {
        const results: any[] = [];
        const parser = parse(
          {
            columns: true, // Treat the first row as column headers
            skip_empty_lines: true, // Skip empty lines
            trim: true, // Trim whitespace from values
          },
          (err, records) => {
            if (err) {
              return reject(err);
            }
            resolve(records);
          }
        );
  
        // Feed the file buffer to the parser
        parser.write(fileBuffer);
        parser.end();
    });
}

export default parseCSV;