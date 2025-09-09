import fs from 'fs';

class FileReader {
    static readInputFile(filePath) {
        if (!fs.existsSync(filePath)) {
            throw new Error(`Arquivo ${filePath} não encontrado!`);
        }

        const content = fs.readFileSync(filePath, 'utf8');
        const lines = content.split('\n')
            .map(line => line.trim())
            .filter(line => line !== '');

        if (lines.length === 0) {
            throw new Error('Arquivo está vazio ou contém apenas linhas em branco.');
        }

        return lines;
    }
}

export default FileReader;