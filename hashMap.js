export class HashMap {
    constructor(loadFactor = 0.75, capacity = 16, size = 0) {
        /*this.keyValuePairs = [];*/
        this.keyValuePairs = new Array(capacity);
        this.loadFactor = loadFactor;
        this.capacity = capacity;
        this.size = size;
    }

    hash(key) {
        let hashCode = 0;
        let finalHashCode = 0;
        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = primeNumber * hashCode + key.charCodeAt(i);
            finalHashCode = hashCode % this.capacity;
        }
        
        return finalHashCode;
    }

    set(key, value) {
        const index = this.hash(key);
        
        if (!this.keyValuePairs[index]) {
            this.keyValuePairs[index] = []; 
        } 

        let bucket = this.keyValuePairs[index]; 
        if (bucket) {    
            for (let i = 0; i < bucket.length; i++) {
                if (bucket[i][0] === key) {
                    bucket[i][1] = value;
                    return;
                } 
            }
        }     
        
        bucket.push([key, value]);
        this.size++;

        if ((this.size / this.capacity) > this.loadFactor) {
            //this.capacity *= 2;
            this.resizeAndRehash();
        }
    }
    
    /**this doesn't seem to have been discussed? - rehashing is very important when capacity doubles?*/
    resizeAndRehash() {
        const oldBuckets = this.keyValuePairs;
        this.capacity *= 2;
        this.keyValuePairs = new Array(this.capacity);
        this.size = 0;

        for (const bucket of oldBuckets) {
            if (bucket) {
                for (const [key, value] of bucket) {
                    this.set(key, value);
                }
            }
        }
    }

    get(key) {
        const index = this.hash(key);
        let bucket = this.keyValuePairs[index];
        if (bucket) {
            for (let item of bucket) {
                if (item[0] === key) {
                    return item[1];
                } 
            }
        } 
        
        return undefined;
    }

    has(key) {
        const index = this.hash(key);
        let itExists = false;
        let bucket = this.keyValuePairs[index];
        if (bucket) {
            for (let item of bucket) {
                if (item[0] === key) {
                    itExists = true;
                } 
            }
        } 
        
        return itExists;
    }

    remove(key) {
        const index = this.hash(key);
        let itExists = false;
        let bucket = this.keyValuePairs[index];
        if (bucket) {
            for (let i = 0; i < bucket.length; i++) {
                if (bucket[i][0] === key) {
                    bucket.splice(i, 1);
                    itExists = true;
                }
            }
        }

        return itExists;
    }

    length() {
        let count = 0;
        for (let bucket of this.keyValuePairs) {
            if (bucket) {
                count += bucket.length;
            }
        }

        return count;
    }

    clear() {
        this.keyValuePairs = [];
    }

    keys() {
        let buckets = this.keyValuePairs;
        let arrayKeys = [];
        for (let bucket of buckets) {
            if (bucket) {
                for (let i = 0; i < bucket.length; i++) {
                    arrayKeys.push(bucket[i][0]);
                }
            }
        }

        return arrayKeys;
    }

    values() {
        let buckets = this.keyValuePairs;
        let arrayValues = [];
        for (let bucket of buckets) {
            if (bucket) {
                for (let i = 0; i < bucket.length; i++) {
                    arrayValues.push(bucket[i][1]);
                }
            }
        }

        return arrayValues;
    }

    entries() {
        let arrayPairs = [];
        for (let bucket of this.keyValuePairs) {
            if (bucket) {
                for (let i = 0; i < bucket.length; i++) {
                    arrayPairs.push(bucket[i]);
                }
            }
        }

        return arrayPairs;
    }
}