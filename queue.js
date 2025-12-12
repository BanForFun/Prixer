export async function processQueue(callback, count, parallelism) {
    const pool = Array.from({ length: parallelism }, (_, index) => Promise.resolve(index))

    for (let i = 0; i < count; i++) {
        const freeIndex = await Promise.race(pool)
        pool[freeIndex] = callback(i).then(() => freeIndex)
    }
}

