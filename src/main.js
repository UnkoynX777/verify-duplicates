import FileReader from './lib/fileReader.js';
import DuplicateProcessor from './lib/duplicateProcessor.js';
import FileWriter from './utils/fileWriter.js';
import CONFIG from './config/settings.js';

class DuplicateRemover {
    static process(inputFile = 'input.txt', uniqueFile = 'unique_lines.txt', duplicateFile = 'duplicate_lines.txt', distinctFile = 'distinct_lines.txt') {
        try {
            const lines = FileReader.readInputFile(inputFile);
            const result = DuplicateProcessor.processLines(lines);
            const writeResult = FileWriter.writeFiles(result.unique, result.duplicates, result.distinct, uniqueFile, duplicateFile, distinctFile);
            
            this.displayResults(writeResult, result.stats);
            return result;
        } catch (error) {
            console.error('Erro:', error.message);
            throw error;
        }
    }

    static displayResults(writeResult, stats) {
        console.log(`✅ Arquivo '${writeResult.uniqueFile.name}' criado com ${writeResult.uniqueFile.count} linhas únicas.`);
        console.log(`✅ Arquivo '${writeResult.duplicateFile.name}' criado com ${writeResult.duplicateFile.count} linhas duplicadas.`);
        console.log(`✅ Arquivo '${writeResult.distinctFile.name}' criado com ${writeResult.distinctFile.count} linhas distintas (sem duplicatas).`);
        
        console.log('\n📊 Estatísticas:');
        console.log(`Total de linhas processadas: ${stats.totalLines}`);
        console.log(`Linhas únicas: ${stats.uniqueCount}`);
        console.log(`Linhas duplicadas: ${stats.duplicateCount}`);
        console.log(`Total de linhas distintas: ${stats.distinctLines}`);
    }
}

export default DuplicateRemover;