export function analyze(ast: any) {
  const symbols: any = {};
  const functions: any = {};
  const errors: string[] = [];

  let nodes: any[] = [];

  if (ast?.type === "Program" && Array.isArray(ast.body)) {
    nodes = ast.body;
  } else if (Array.isArray(ast)) {
    nodes = ast;
  } else if (ast) {
    nodes = [ast];
  }

  for (const node of nodes) {
    if (!node || !node.type) continue;

    /* ================= VARIABLE ================= */

    if (node.type === "VariableDeclaration") {

      // Store variable inside symbol table
      symbols[node.name] = {
        kind: "variable",
        value: node.value,
      };
    }

    /* ================= FUNCTION ================= */

    else if (node.type === "FunctionDeclaration") {

      if (functions[node.name]) {
        errors.push(`Duplicate function: ${node.name}`);
      }

      functions[node.name] = {
        kind: "function",
      };
    }

    /* ================= FUNCTION CALL ================= */

    else if (node.type === "FunctionCall") {
      if (!functions[node.name]) {
        errors.push(`Function not defined: ${node.name}`);
      }
    }

    /* ================= PRINT ================= */

    else if (node.type === "PrintStatement") {
      if (typeof node.value === "string") {
        if (!symbols[node.value]) {
          errors.push(`Variable not declared: ${node.value}`);
        }
      }
    }

    /* ================= BINARY OP ================= */

    /* ================= BINARY OP ================= */

    else if (node.type === "BinaryOperation") {

    // ✅ LEFT
        if (
            typeof node.left === "string" &&
            isNaN(Number(node.left)) &&   // 🔥 ignore numbers like "1"
            !symbols[node.left]
        ) {
            errors.push(`Variable not declared: ${node.left}`);
        }

        // ✅ RIGHT
        if (
            typeof node.right === "string" &&
            isNaN(Number(node.right)) &&  // 🔥 ignore numbers like "3"
            !symbols[node.right]
        ) {
            errors.push(`Variable not declared: ${node.right}`);
        }
    }
  }

  return {
    symbols,
    functions,
    errors,
  };
}