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

  insert(value) {
    const newNode = new Node(value);
    if (this.root === null) {
      this.root = newNode;
      return this;
    }
    let temp = this.root;
    while (true) {
      if (newNode.value === temp.value) return undefined;
      if (newNode.value < temp.value) {
        if (temp.left === null) {
          temp.left = newNode;
          return this;
        }
        temp = temp.left;
      } else {
        if (temp.right === null) {
          temp.right = newNode;
          return this;
        }
        temp = temp.right;
      }
    }
  }
  rContains(value, currNode = this.root) {
    if (currNode === null) return false;
    if (value === currNode.value) return true;
    if (value < currNode.value) {
      return this.rContains(value, currNode.left);
    } else {
      return this.rContains(value, currNode.right);
    }
  }
}
let myBst = new BST();
myBst.insert(47);
myBst.insert(21);
myBst.insert(76);
myBst.insert(18);
myBst.insert(27);
myBst.insert(52);
myBst.insert(82);

console.log(myBst.rContains(27));
console.log(myBst.rContains(50));
console.log(myBst);
