/**
 * Automated Micro-Benchmark Suite for Algorithm Paradigms
 *
 * Đo lường thông lượng thực thi (ops/sec) và thời gian xử lý giữa các trường phái
 * giải thuật cốt lõi trong V8 Engine (Node.js).
 */
import {
    lengthOfLongestSubstringASCII,
    lengthOfLongestSubstringMap,
    lengthOfLongestSubstringSet,
} from '../patterns/Sliding_Window/3-longest-substring.js'
import {
    trapRainWaterDP,
    trapRainWaterMonotonicStack,
    trapRainWaterTwoPointers,
} from '../patterns/Two_Pointers/42-trap-rain-water.js'
import {
    hammingWeightBitHacks,
    hammingWeightKernighan,
    hammingWeightShift,
} from '../patterns/Bitwise_Manipulation/191-number-of-1-bits.js'
import {
    twoSumBinarySearch,
    twoSumTwoPointers,
} from '../patterns/Two_Pointers/167-two-sum.js'

interface BenchmarkResult {
    name: string
    iterations: number
    elapsedMs: number
    opsPerSec: number
}

function runBenchmark(
    name: string,
    iterations: number,
    fn: () => void
): BenchmarkResult {
    // Warmup JIT compiler
    for (let i = 0; i < Math.min(1000, iterations / 10); i++) {
        fn()
    }

    const start = performance.now()
    for (let i = 0; i < iterations; i++) {
        fn()
    }
    const end = performance.now()
    const elapsedMs = Math.max(0.001, end - start)
    const opsPerSec = Math.round((iterations / elapsedMs) * 1000)

    return { name, iterations, elapsedMs, opsPerSec }
}

export function runAllBenchmarks(): BenchmarkResult[] {
    const results: BenchmarkResult[] = []

    console.log('='.repeat(70))
    console.log('⚡ THỬ NGHIỆM HIỆU NĂNG VI XỬ LÝ (DSA PATTERN MICRO-BENCHMARKS) ⚡')
    console.log('='.repeat(70))

    // 1. Bitwise Population Count
    console.log('\n[1] Bitwise Population Count (1,000,000 iterations):')
    const testNum = 0x7fffffff // 31 bits
    const bitIters = 1_000_000
    results.push(
        runBenchmark('SWAR Popcount (Parallel ALU)', bitIters, () =>
            hammingWeightBitHacks(testNum)
        )
    )
    results.push(
        runBenchmark('Brian Kernighan (n &= n - 1)', bitIters, () =>
            hammingWeightKernighan(testNum)
        )
    )
    results.push(
        runBenchmark('Bit Shift (n >>> 1)', bitIters, () =>
            hammingWeightShift(testNum)
        )
    )

    // 2. Sliding Window (LC 3)
    console.log('\n[2] Longest Substring Without Repeating (50,000 iterations):')
    const sampleStr = 'thequickbrownfoxjumpsoverthelazydog1234567890!@#$%^&*'
    const strIters = 50_000
    results.push(
        runBenchmark('ASCII Int32Array(128) Jump', strIters, () =>
            lengthOfLongestSubstringASCII(sampleStr)
        )
    )
    results.push(
        runBenchmark('Universal Map Jump', strIters, () =>
            lengthOfLongestSubstringMap(sampleStr)
        )
    )
    results.push(
        runBenchmark('Shrinkable Set Window', strIters, () =>
            lengthOfLongestSubstringSet(sampleStr)
        )
    )

    // 3. Trapping Rain Water (LC 42)
    console.log('\n[3] Trapping Rain Water (50,000 iterations):')
    const terrain = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1, 4, 1, 0, 2, 3, 1]
    const trapIters = 50_000
    results.push(
        runBenchmark('Two Pointers (O(1) Space)', trapIters, () =>
            trapRainWaterTwoPointers(terrain)
        )
    )
    results.push(
        runBenchmark('Dynamic Programming (O(N) Space)', trapIters, () =>
            trapRainWaterDP(terrain)
        )
    )
    results.push(
        runBenchmark('Monotonic Stack (Horizontal Layers)', trapIters, () =>
            trapRainWaterMonotonicStack(terrain)
        )
    )

    // In bảng kết quả
    for (const r of results) {
        console.log(
            `  • ${r.name.padEnd(38)}: ${r.elapsedMs.toFixed(2)} ms | ${r.opsPerSec.toLocaleString()} ops/sec`
        )
    }

    console.log('\n' + '='.repeat(70) + '\n')
    return results
}

// Chạy trực tiếp nếu file được thực thi bằng CLI
if (process.argv[1]?.includes('benchmark-patterns')) {
    runAllBenchmarks()
}
