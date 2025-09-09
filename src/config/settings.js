export const CONFIG = {
  files: {
    defaultInputFile: 'input.txt',
    defaultOutputFile: 'output.txt',
    duplicatesFile: 'duplicates.txt',
    encoding: 'utf8'
  },

  processing: {
    caseSensitive: false,
    trimWhitespace: true,
    ignoreEmptyLines: true
  },

  output: {
    showProgress: true,
    showStatistics: true,
    logLevel: 'info'
  }
};

export default CONFIG;