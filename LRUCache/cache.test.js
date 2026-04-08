const LRUCache = require("./cache");

describe("LRU", () => {
    describe("Basic tests", () => {
        it('default to size 5 if no size provided', () => {
            const cache = new LRUCache();

            expect(cache.size()).toBe(5)
        })
    })

    describe("Insertion", () => {
        it('should be able to insert new item', () => {
            const cache = new LRUCache();

            cache.insert("key1", 12)

            expect(cache.get('key1')).not.toBeNull();
            expect(cache.get('key1').value).toBe(12);
        })

        it('should be able to overwrite existing cache entry', () => {
            const cache = new LRUCache();

            cache.insert("key1", 12)

            expect(cache.get('key1')).not.toBeNull();
            expect(cache.get('key1').value).toBe(12);

            cache.insert("key1", 21)

            expect(cache.get('key1')).not.toBeNull();
            expect(cache.get('key1').value).toBe(21);
        })

        it('inserted node should become most recent in cache', () => {
            const cache = new LRUCache();

            cache.insert("key1", 12)
            cache.insert("key2", 21)

            expect(cache.getMostRecent().value).toBe(21);
        })

        it.only('should invalidate oldest nodes if cache is overflowing', () => {
            const cache = new LRUCache(4);

            cache.insert("key1", 12);
            cache.insert("key2", 13);
            cache.insert("key3", 14);
            cache.insert("key4", 15);
            cache.insert("key5", 16);

            expect(cache.currentSize()).toBe(4);
            expect(cache.get('key1')).toBeNull()
        })
    })
})