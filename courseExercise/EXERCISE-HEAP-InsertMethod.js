class Heap {
  #heap = [];

  getHeap() {
    return [...this.#heap];
  }
  #leftchild(index) {
    return 2 * index + 1;
  }
  #rigthchild(index) {
    return 2 * index + 2;
  }
  #parent(index) {
    return Math.floor((index - 1) / 2);
  }
  #swap(index1, index2) {
    [this.#heap[index1], this.#heap[index2]] = [
      this.#heap[index2],
      this.#heap[index1],
    ];
  }
  insert(value) {
    this.#heap.push(value);
    let curr = this.#heap.length - 1;
    while (curr > 0 && this.#heap[curr] > this.#heap[this.#parent(curr)]) {
      this.#swap(curr, this.#parent(curr));
      curr = this.#parent(curr);
    }
  }
}

const myHeap = new Heap();
myHeap.insert(99);
myHeap.insert(72);
myHeap.insert(61);
myHeap.insert(58);

console.log(myHeap.getHeap());
myHeap.insert(100);

console.log(myHeap.getHeap());

myHeap.insert(75);

console.log(myHeap.getHeap());
