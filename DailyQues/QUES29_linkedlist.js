class LinkedList {
  constructor(data) {
    this.head = {
      value: data,
      next: null,
    };
    this.tail = this.head;
    this.size = 1;
  }
  addNode(data) {
    const newNode = {
      value: data,
      next: null,
    };
    this.tail.next = newNode;
    this.tail = newNode;
    this.size++;
  }
  findMidle() {
    const mid = Math.floor(this.size / 2);
    console.log(mid);
    let currNode = this.head;
    let count = 0;
    while (count <= this.size) {
      if (count === mid) {
        return currNode;
      }
      count++;
      currNode = currNode.next;
    }
    return -1;
  }
}
const list = new LinkedList(1);
list.addNode(2);
list.addNode(3);
list.addNode(4);
console.log(list.findMidle());
console.log(list);
