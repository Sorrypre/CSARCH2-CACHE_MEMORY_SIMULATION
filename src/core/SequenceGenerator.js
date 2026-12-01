import { MAIN_MEMORY_BLOCKS } from "./Constants.js";

// Helper functions to generate sequences matching the specification
export function generateSequentialSequence(n) {
    const sequence = []; 
     
    for (let repeat = 0; repeat < 2; repeat++) {
        for (let block = 0; block < 2 * n; block++) {
            sequence.push(block)
        }
    }
    return sequence;
}

export function generateMidRepeatSequence(n) {
    const sequence = [];

    for (let block = 0; block <= n - 1; block++) {
        sequence.push(block);
    }

    for (let repeat = 0; repeat < 2; repeat++) {
        for (let block = 0; block <= (2 * n) - 1; block++) {
            sequence.push(block);
        }
    }
    for (let block = n - 1; block >= 0; block--) {
        sequence.push(block);
    }
    for (let repeat = 0; repeat < 2; repeat++) {
        for (let block = (2 * n) - 1; block >= 0; block--) {
            sequence.push(block);
        }
    }
    return sequence;
}

export function generateRandomSequence(length = 64, mainMemorySize = 1024) {
    const sequence = [];

    for (let i = 0; i < length; i++) {
        const randomBlock = Math.floor(Math.random() * mainMemorySize)
        sequence.push(randomBlock);
    }
    return sequence;
}

export function parseCustomSequence(rawInput) {
    if (!rawInput || !rawInput.trim()) {
        throw new Error("Please enter at least one block number.");
    }

    const tokens = rawInput.split(",").map((item) => item.trim()).filter((item) => item.length > 0);

    if (tokens.length === 0) {
        throw new Error("Please enter at least one valid block number.");
    }

    return tokens.map((token) => {
        const block = Number(token);
        if (!Number.isInteger(block) || block < 0 || block >= MAIN_MEMORY_BLOCKS) {
            throw new Error(
                `Invalid block "${token}". Must be an integer between 0 and ${MAIN_MEMORY_BLOCKS - 1}.`
            );
        }
        return block;
    });
}