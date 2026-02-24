export type Node =
  | ProgramNode
  | VariableNode
  | PrintNode
  | PrintRangeNode
  | FunctionNode
  | CallNode
  | IfNode
  | BinaryOpNode;

export class ProgramNode {
  type = "Program";
  constructor(public body: Node[]) {}

  toJSON() {
    return {
      type: this.type,
      body: this.body.map((n: any) => n.toJSON()),
    };
  }
}

export class VariableNode {
  type = "VariableDeclaration";
  constructor(public name: string, public value: number) {}

  toJSON() {
    return { type: this.type, name: this.name, value: this.value };
  }
}

export class PrintNode {
  type = "PrintStatement";
  constructor(public value: string | number) {}

  toJSON() {
    return { type: this.type, value: this.value };
  }
}

export class PrintRangeNode {
  type = "PrintRange";
  constructor(public start: number, public end: number) {}

  toJSON() {
    return { type: this.type, start: this.start, end: this.end };
  }
}

export class FunctionNode {
  type = "FunctionDeclaration";
  constructor(public name: string) {}

  toJSON() {
    return { type: this.type, name: this.name };
  }
}

export class CallNode {
  type = "FunctionCall";
  constructor(public name: string) {}

  toJSON() {
    return { type: this.type, name: this.name };
  }
}

export class IfNode {
  type = "IfStatement";
  constructor(
    public left: number,
    public operator: string,
    public right: number,
    public body: any
  ) {}

  toJSON() {
    return {
      type: this.type,
      left: this.left,
      operator: this.operator,
      right: this.right,
      body: this.body.toJSON(),
    };
  }
}

export class BinaryOpNode {
  type = "BinaryOperation";
  constructor(
    public operator: string,
    public left: string | number,
    public right: string | number
  ) {}

  toJSON() {
    return {
      type: this.type,
      operator: this.operator,
      left: this.left,
      right: this.right,
    };
  }
}