class ArrayQueue {
  constructor(capacity) {
    if (!Number.isInteger(capacity) || capacity <= 0) {
      throw new Error("Capacity must be a positive integer.");
    }

    this.capacity = capacity;
    this.items = new Array(capacity);
    this.front = 0;
    this.rear = 0;
    this.size = 0;
  }

  enqueue(element) {
    if (this.size === this.capacity) {
      throw new Error("Queue is full.");
    }

    this.items[this.rear] = element;
    this.rear = (this.rear + 1) % this.capacity;
    this.size += 1;
  }

  dequeue() {
    if (this.isEmpty()) {
      return null;
    }

    const value = this.items[this.front];
    this.items[this.front] = undefined;
    this.front = (this.front + 1) % this.capacity;
    this.size -= 1;
    return value;
  }

  isEmpty() {
    return this.size === 0;
  }

  peek() {
    if (this.isEmpty()) {
      return null;
    }

    return this.items[this.front];
  }
}

class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedListQueue {
  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }

  enqueue(element) {
    const newNode = new Node(element);

    if (this.isEmpty()) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
    }

    this.size += 1;
  }

  dequeue() {
    if (this.isEmpty()) {
      return null;
    }

    const value = this.head.value;
    this.head = this.head.next;
    this.size -= 1;

    if (this.head === null) {
      this.tail = null;
    }

    return value;
  }

  isEmpty() {
    return this.size === 0;
  }

  peek() {
    if (this.isEmpty()) {
      return null;
    }

    return this.head.value;
  }
}

// Example usage:
const fixedQueue = new ArrayQueue(3);
fixedQueue.enqueue(10);
fixedQueue.enqueue(20);
fixedQueue.enqueue(30);
console.log("ArrayQueue peek:", fixedQueue.peek()); // 10
console.log("ArrayQueue dequeue:", fixedQueue.dequeue()); // 10
console.log("ArrayQueue isEmpty:", fixedQueue.isEmpty()); // false

const dynamicQueue = new LinkedListQueue();
dynamicQueue.enqueue(1);
dynamicQueue.enqueue(2);
dynamicQueue.enqueue(3);
console.log("LinkedListQueue peek:", dynamicQueue.peek()); // 1
console.log("LinkedListQueue dequeue:", dynamicQueue.dequeue()); // 1
console.log("LinkedListQueue isEmpty:", dynamicQueue.isEmpty()); // false

class MinHeapPriorityQueue {
  constructor() {
    this.heap = [];
  }

  insert(element) {
    this.heap.push(element);
    this.bubbleUp(this.heap.length - 1);
  }

  extractMin() {
    if (this.isEmpty()) {
      return null;
    }

    if (this.heap.length === 1) {
      return this.heap.pop();
    }

    const min = this.heap[0];
    this.heap[0] = this.heap.pop();
    this.bubbleDown(0);
    return min;
  }

  peekMin() {
    if (this.isEmpty()) {
      return null;
    }

    return this.heap[0];
  }

  isEmpty() {
    return this.heap.length === 0;
  }

  bubbleUp(index) {
    let currentIndex = index;

    while (currentIndex > 0) {
      const parentIndex = Math.floor((currentIndex - 1) / 2);

      if (this.heap[parentIndex] <= this.heap[currentIndex]) {
        break;
      }

      [this.heap[parentIndex], this.heap[currentIndex]] = [
        this.heap[currentIndex],
        this.heap[parentIndex],
      ];
      currentIndex = parentIndex;
    }
  }

  bubbleDown(index) {
    let currentIndex = index;
    const length = this.heap.length;

    while (true) {
      const leftChild = 2 * currentIndex + 1;
      const rightChild = 2 * currentIndex + 2;
      let smallest = currentIndex;

      if (leftChild < length && this.heap[leftChild] < this.heap[smallest]) {
        smallest = leftChild;
      }

      if (rightChild < length && this.heap[rightChild] < this.heap[smallest]) {
        smallest = rightChild;
      }

      if (smallest === currentIndex) {
        break;
      }

      [this.heap[currentIndex], this.heap[smallest]] = [
        this.heap[smallest],
        this.heap[currentIndex],
      ];
      currentIndex = smallest;
    }
  }
}

class OrderedArrayPriorityQueue {
  constructor() {
    this.items = [];
  }

  insert(element) {
    if (this.isEmpty()) {
      this.items.push(element);
      return;
    }

    let i = 0;
    while (i < this.items.length && this.items[i] <= element) {
      i += 1;
    }

    this.items.splice(i, 0, element);
  }

  extractMin() {
    if (this.isEmpty()) {
      return null;
    }

    return this.items.shift();
  }

  peekMin() {
    if (this.isEmpty()) {
      return null;
    }

    return this.items[0];
  }

  isEmpty() {
    return this.items.length === 0;
  }
}

// Example usage:
const minHeapPQ = new MinHeapPriorityQueue();
minHeapPQ.insert(30);
minHeapPQ.insert(10);
minHeapPQ.insert(20);
console.log("MinHeap peekMin:", minHeapPQ.peekMin()); // 10
console.log("MinHeap extractMin:", minHeapPQ.extractMin()); // 10
console.log("MinHeap isEmpty:", minHeapPQ.isEmpty()); // false

const orderedArrayPQ = new OrderedArrayPriorityQueue();
orderedArrayPQ.insert(30);
orderedArrayPQ.insert(10);
orderedArrayPQ.insert(20);
console.log("OrderedArray peekMin:", orderedArrayPQ.peekMin()); // 10
console.log("OrderedArray extractMin:", orderedArrayPQ.extractMin()); // 10
console.log("OrderedArray isEmpty:", orderedArrayPQ.isEmpty()); // false
