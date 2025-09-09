import fs from 'fs';

class FileWriter {
    static writeFiles(uniqueLines, duplicateLines, distinctLines, uniqueFile = 'unique_lines.txt', duplicateFile = 'duplicate_lines.txt', distinctFile = 'distinct_lines.txt') {
        const results = {
            uniqueFile: {
                name: uniqueFile,
                count: uniqueLines.length,
                created: false
            },
            duplicateFile: {
                name: duplicateFile,
                count: duplicateLines.length,
                created: false
            },
            distinctFile: {
                name: distinctFile,
                count: distinctLines.length,
                created: false
            }
        };

        try {
            if (uniqueLines.length > 0) {
                fs.writeFileSync(uniqueFile, uniqueLines.join('\n') + '\n', 'utf8');
            } else {
                fs.writeFileSync(uniqueFile, '', 'utf8');
            }
            results.uniqueFile.created = true;

            if (duplicateLines.length > 0) {
                fs.writeFileSync(duplicateFile, duplicateLines.join('\n') + '\n', 'utf8');
            } else {
                fs.writeFileSync(duplicateFile, '', 'utf8');
            }
            results.duplicateFile.created = true;

            if (distinctLines.length > 0) {
                fs.writeFileSync(distinctFile, distinctLines.join('\n') + '\n', 'utf8');
            } else {
                fs.writeFileSync(distinctFile, '', 'utf8');
            }
            results.distinctFile.created = true;

            return results;
        } catch (error) {
            throw new Error(`Erro ao escrever arquivos: ${error.message}`);
        }
    }
}

export default FileWriter;