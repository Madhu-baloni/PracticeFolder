class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BST {
  constructor() {
    this.root = null;
  }
  #rInsert(value, currNode = this.root) {
    if (currNode === null) return new Node(value);
    if (currNode.value > value) {
      currNode.left = this.#rInsert(value, currNode.left);
    } else if (currNode.value < value) {
      currNode.right = this.#rInsert(value, currNode.right);
    }
    return currNode;
  }
  rInsert(value) {
    if (this.root === null) {
      this.root = new Node(value);
    } else {
      this.#rInsert(value, this.root);
    }
  }
}

let myBST = new BST();
myBST.rInsert(2);
myBST.rInsert(1);
myBST.rInsert(3);
console.log(myBST.root.value);
console.log(myBST.root.left.value);
console.log(myBST.root.right.value);
console.log(myBST);
