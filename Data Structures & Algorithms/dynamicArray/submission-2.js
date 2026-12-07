class DynamicArray {
    /**
     * @constructor
     * @param {number} capacity
     */
    arr = null;
    cap = -1;
    lastIdx = -1;
    constructor(capacity) {
        this.arr = new Array(capacity);
        this.cap = capacity;
    }

    /**
     * @param {number} i
     * @returns {number}
     */
    get(i) {
        if (i >= 0 && i < this.cap) return this.arr[i];
        return -1;
    }

    /**
     * @param {number} i
     * @param {number} n
     * @returns {void}
     */
    set(i, n) {
        if (i >= 0 && i < this.cap) this.arr[i] = n;
        if (i > this.lastIdx) this.lastIdx = i;
    }

    /**
     * @param {number} n
     * @returns {void}
     */
    pushback(n) {
        if (this.lastIdx + 1 < this.cap) {
           
        }
        else {
            this.resize();
        }

        this.arr[++this.lastIdx] = n;
    }

    /**
     * @returns {number}
     */
    popback() {
        const lastEl = this.arr[this.lastIdx];
        this.arr[this.lastIdx] = null;
        this.lastIdx--;
        return lastEl;
    }

    /**
     * @returns {void}
     */
    resize() {
        const newCap = this.cap * 2;
        const newArr = new Array(newCap);

        for (let idx in this.arr) {
            newArr[idx] = this.arr[idx];
        }

        this.arr = newArr;
        this.cap = newCap;

    }

    /**
     * @returns {number}
     */
    getSize() {
        return this.lastIdx + 1;
    }

    /**
     * @returns {number}
     */
    getCapacity() {
        return this.cap;
    }
}
