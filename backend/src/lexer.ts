export interface Token {
  type: string;
  value: string;
}

export function tokenize(input: string): Token[] {
  const words = input.toLowerCase().match(/\w+/g) || [];
  return words.map(word => {
    if (!isNaN(Number(word))) {
      return { type: "NUMBER", value: word };
    }
    return { type: "WORD", value: word };
  });
}