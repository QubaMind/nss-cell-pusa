// Minimal process typing for environments without @types/node installed
declare var process: {
  env: { [key: string]: string | undefined };
};
