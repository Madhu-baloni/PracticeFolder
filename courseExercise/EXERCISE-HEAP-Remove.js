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
  #sinkDown(index) {
    let maxIndex = index;
    let size = this.#heap.length;
    while (true) {
      let leftIdx = this.#leftchild(index);
      let rightIdx = this.#rigthchild(index);
      if (leftIdx < size && this.#heap[leftIdx] > this.#heap[maxIndex]) {
        maxIndex = leftIdx;
      }
      if (rightIdx < size && this.#heap[rightIdx] > this.#heap[maxIndex]) {
        maxIndex = rightIdx;
      }
      if (maxIndex !== index) {
        this.#swap(index, maxIndex);
        index = maxIndex;
      } else {
        return;
      }
    }
  }
  insert(value) {
    this.#heap.push(value);
    let curr = this.#heap.length - 1;
    while (curr > 0 && this.#heap[curr] > this.#heap[this.#parent(curr)]) {
      this.#swap(curr, this.#parent(curr));
      curr = this.#parent(curr);
    }
  }

  remove() {
    if (this.#heap.length === 0) return null;
    if (this.#heap.length === 1) {
      return this.#heap.pop();
    }
    const maxValue = this.#heap[0];
    this.#heap[0] = this.#heap.pop();
    this.#sinkDown(0);
    return maxValue;
  }
}

const myHeap = new Heap();
myHeap.insert(95);
myHeap.insert(75);
myHeap.insert(80);
myHeap.insert(55);
myHeap.insert(60);
myHeap.insert(50);
myHeap.insert(65);

console.log(myHeap.getHeap());
myHeap.remove();

console.log(myHeap.getHeap());

myHeap.remove();

console.log(myHeap.getHeap());
