class LLNode {
    constructor(value, prev = null, next = null) {
        this.value = value;
        this.prev = prev;
        this.next = next;
    }
}

class DoublyLinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
    }

    insert(value) {
        const newNode = new LLNode(value)

        if (!this.head) {
            this.head = newNode;
        }
        else {
            if (this.tail) {
                this.tail.next = newNode;
            }

            newNode.prev = this.tail;
            this.tail = newNode;
        }

        return newNode;
    }

    insertAtHead(value) {
        const newNode = new LLNode(value)

        if (!this.head) {
            this.head = newNode;
        }
        else {
            if (this.head) {
                this.head.prev = newNode;
            }

            newNode.next = this.head;
            this.head = newNode;
        }

        return newNode;
    }

    makeHead(node) {
        const prevNode = node?.prev;
        const nextNode = node?.next;

        if (prevNode) {
            prevNode.next = nextNode;
        }

        if (nextNode) {
            nextNode.prev = prevNode;
        }

        node.next = this.head

        if (this.head) {
            this.head.prev = node;
        }

        this.head = node;
    }

    getHead() {
        return this.head;
    }
    
    removeLeast() {
        if (this.tail) {
            this.tail = this.tail.prev;
        }
    }
}

class LRUCache {
    constructor(size = 5) {
        this.cacheSize = size;
        this.lookUp = {};
        this.list = new DoublyLinkedList();
    }

    insert(key, value) {
        const existing = this.get(key);
        let node;

        if (existing) {
            existing.value = value;
            node = existing
        }
        else {
            if (this.currentSize() >= this.cacheSize) {
                this.removeLeastUsed();
            }
            
            node = this.list.insertAtHead(value);
            this.lookUp[key] = node;
        }

        // this.makeMostRecent(node);
    }

    get(key) {
        if (this.lookUp?.hasOwnProperty(key)) {
            const res = this.lookUp[key];
            return res;
        }

        return null;
    }

    getMostRecent() {
        return this.list.getHead();
    }

    makeMostRecent(node) {
        if (!node) return;

        this.list.makeHead(node);

    }

    removeLeastUsed() {
        this.list.removeLeast();
    }


    // delete()

    // clear()





    size() {
        return this.cacheSize;
    }

    currentSize() {
        return Object.keys(this.lookUp).length;
    }
}

module.exports = LRUCache