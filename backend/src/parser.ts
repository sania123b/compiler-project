import { Token } from "./lexer";
import {
  ProgramNode,
  VariableNode,
  PrintNode,
  PrintRangeNode,
  FunctionNode,
  CallNode,
  IfNode,
  BinaryOpNode,
} from "./ast";

export function parse(tokens: Token[]) {
  let pos = 0;

  function peek() {
    return tokens[pos];
  }

  function consume() {
    return tokens[pos++];
  }

  function match(value: string) {
    if (peek()?.value === value) {
      pos++;
      return true;
    }
    return false;
  }

  /* ===================================================== */

  function convertToNumberOrString(value: any) {
    if (!value) return 0;
    return isNaN(Number(value)) ? value : Number(value);
  }

  /* ===================================================== */

  function parseStatement(): any {

    /* ================= LET ================= */

    if (match("let")) {
      const name = consume()?.value;
      match("=");

      const valueToken = consume();
      const value = convertToNumberOrString(valueToken?.value);

      return new VariableNode(name!, value as number);
    }

    /* ================= PRINT NUMBERS FROM TO ================= */

    if (match("print") && match("numbers") && match("from")) {

      const startToken = consume();
      const start = Number(startToken?.value || 0);

      match("to");

      const endToken = consume();
      const end = Number(endToken?.value || 0);

      return new PrintRangeNode(start, end);
    }

    /* ================= PRINT ================= */

    if (match("print")) {

      const valueToken = consume();
      const value = convertToNumberOrString(valueToken?.value);

      return new PrintNode(value);
    }

    /* ================= FUNCTION ================= */

    if (match("create") && match("function") && match("called")) {
      const name = consume()?.value;
      return new FunctionNode(name!);
    }

    /* ================= FUNCTION CALL ================= */

    if (match("call")) {
      const name = consume()?.value;
      return new CallNode(name!);
    }

    /* ================= IF STATEMENT ================= */

    if (match("if")) {

      const leftToken = consume();
      const left = convertToNumberOrString(leftToken?.value);

      const operator = consume()?.value || "";

      const rightToken = consume();
      const right = convertToNumberOrString(rightToken?.value);

      match("then");

      const body = parseStatement();

      return new IfNode(left as any, operator, right as any, body);
    }

    /* ================= BINARY OPERATION ================= */

    const operators = ["add", "subtract", "multiply", "divide"];

    if (operators.includes(peek()?.value || "")) {

      const operator = consume()?.value!;

      const leftToken = consume();
      const left = convertToNumberOrString(leftToken?.value);

      match("and");

      const rightToken = consume();
      const right = convertToNumberOrString(rightToken?.value);

      return new BinaryOpNode(operator, left, right);
    }

    throw new Error("Invalid syntax near: " + peek()?.value);
  }

  /* ===================================================== */

  const body: any[] = [];

  while (pos < tokens.length) {
    body.push(parseStatement());
  }

  return new ProgramNode(body);
}