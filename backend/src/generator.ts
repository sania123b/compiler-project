export function generate(ast: any): string {
  let output = "";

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

    if (node.type === "VariableDeclaration") {
      output += `${node.name} = ${node.value}\n`;
    }

    else if (node.type === "PrintStatement") {
      output += `print(${node.value})\n`;
    }

    else if (node.type === "PrintRange") {
      output += `for i in range(${node.start}, ${node.end + 1}):\n`;
      output += `    print(i)\n`;
    }

    else if (node.type === "FunctionDeclaration") {
      output += `def ${node.name}():\n    pass\n\n`;
    }

    else if (node.type === "FunctionCall") {
      output += `${node.name}()\n`;
    }

    else if (node.type === "BinaryOperation") {

      const opMap: any = {
        add: "+",
        subtract: "-",
        multiply: "*",
        divide: "/",
      };

      const operator = opMap[node.operator] || node.operator;

      output += `result = ${node.left} ${operator} ${node.right}\n`;
      output += `print(result)\n`;
    }
  }

  return output;
}