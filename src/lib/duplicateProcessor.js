class DuplicateProcessor {
    static processLines(lines) {
        const lineCount = new Map();
        const uniqueLines = [];
        const duplicateLines = [];
        const distinctLines = [];

        lines.forEach(line => {
            lineCount.set(line, (lineCount.get(line) || 0) + 1);
        });

        lineCount.forEach((count, line) => {
            distinctLines.push(line);
            if (count === 1) {
                uniqueLines.push(line);
            } else {
                duplicateLines.push(line);
            }
        });

        return {
            unique: uniqueLines,
            duplicates: duplicateLines,
            distinct: distinctLines,
            stats: {
                totalLines: lines.length,
                uniqueCount: uniqueLines.length,
                duplicateCount: duplicateLines.length,
                distinctLines: lineCount.size
            }
        };
    }
}

export default DuplicateProcessor;