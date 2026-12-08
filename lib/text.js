// Splits prose after each sentence. A closing ** or quote mark stays with its sentence.
export const sentences = (str) => str.split(/(?<=[.?!](?:\*\*|”)?)\s+(?=[^a-z])/);

// For metadata and plain-text files, which cannot show the bold marks.
export const plain = (str) => str.replaceAll("**", "");
