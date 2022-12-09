export class Queue {
  constructor() {
    this.queue = [];
  }

  enqueue(item) {
    this.queue.push(item);
  }

  enqueueBatch(items) {
    this.queue = this.queue.concat(items);
  }

  dequeue() {
    if (this.isEmpty()) {
      return null;
    }
    return this.queue.shift();
  }

  isEmpty() {
    return this.queue.length === 0;
  }

  batchDequeue(n) {
    if (n > this.queue.length) {
      return this.queue.splice(0, this.queue.length);
    }
    return this.queue.splice(0, n);
  }

  printQueue() {
    let str = '';
    for (let i = 0; i < this.queue.length; i++) {
      str += JSON.stringify(this.queue[i]) + ' ';
    }
    return str;
  }

  get length() {
    return this.queue.length;
  }

  toArray() {
    return this.queue;
  }
}
