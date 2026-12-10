class Node {
    val = -1;
    next = null;
    constructor(val) {
        this.val = val;
    }
}

class LinkedList {
    root = null;
    size = 0;

    get(index) {
        if (index < 0 || index >= this.size) return -1;

        let curr = 0;
        let ourNode = this.root;
        while (curr < index) {
            ourNode = ourNode.next;
            curr++;
        }
        return ourNode.val;
    }

    insertHead(val) {
        const newNode = new Node(val);
        newNode.next = this.root;
        this.root = newNode;
        this.size++;
    }

    insertTail(val) {
        const newNode = new Node(val);
        if (this.root === null) {
            this.root = newNode;
        } else {
            let currTail = this.root;
            while (currTail.next !== null) {
                currTail = currTail.next;
            }
            currTail.next = newNode;
        }
        this.size++;
    }

    remove(index) {
        if (index < 0 || index >= this.size) return false;

        if (index === 0) {
            this.root = this.root.next;
        } else {
            let curr = 0;
            let prevNode = this.root;
            while (curr < index - 1) {
                prevNode = prevNode.next;
                curr++;
            }
            prevNode.next = prevNode.next.next;
        }
        this.size--;
        return true;
    }

    getValues() {
        const res = [];
        let curr = this.root;
        while (curr !== null) {
            res.push(curr.val);
            curr = curr.next;
        }
        return res;
    }
}