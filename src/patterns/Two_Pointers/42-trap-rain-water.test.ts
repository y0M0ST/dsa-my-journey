import { describe, expect, it } from 'vitest'
import {
    trap,
    trapRainWater,
    trapRainWaterDP,
    trapRainWaterMonotonicStack,
    trapRainWaterTwoPointers,
} from './42-trap-rain-water.js'

describe('Pattern: Two_Pointers -> 42-trap-rain-water', () => {
    const testCases = [
        { height: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1], expected: 6 },
        { height: [4, 2, 0, 3, 2, 5], expected: 9 },
        { height: [3, 3, 3, 3], expected: 0 },
        { height: [1, 2, 3, 4, 5], expected: 0 },
        { height: [5, 4, 3, 2, 1], expected: 0 },
        { height: [3, 0, 3], expected: 3 },
        { height: [5, 1, 4], expected: 3 },
        { height: [10, 0, 0, 0, 5], expected: 15 },
        { height: [], expected: 0 },
        { height: [2], expected: 0 },
        { height: [2, 1], expected: 0 },
    ]

    const implementations = [
        { name: 'trapRainWater (Default)', fn: trapRainWater },
        { name: 'trapRainWaterTwoPointers (O(1) Space)', fn: trapRainWaterTwoPointers },
        { name: 'trapRainWaterDP (Prefix/Suffix Max)', fn: trapRainWaterDP },
        {
            name: 'trapRainWaterMonotonicStack (Horizontal Layers)',
            fn: trapRainWaterMonotonicStack,
        },
        { name: 'trap (Alias)', fn: trap },
    ]

    describe.each(implementations)('$name', ({ fn }) => {
        it.each(testCases)(
            'với mảng địa hình height = $height thì lượng nước đọng lại phải là $expected',
            ({ height, expected }) => {
                expect(fn(height)).toBe(expected)
            }
        )
    })

    describe('Equivalence & Complex Terrains', () => {
        it('cả 3 phương pháp đồng nhất kết quả trên địa hình lòng chảo sâu nhiều đỉnh', () => {
            const complexTerrain = [5, 2, 1, 2, 1, 5, 3, 1, 4]
            const twoPointersRes = trapRainWaterTwoPointers(complexTerrain)
            const dpRes = trapRainWaterDP(complexTerrain)
            const stackRes = trapRainWaterMonotonicStack(complexTerrain)

            expect(twoPointersRes).toBe(dpRes)
            expect(dpRes).toBe(stackRes)
        })
    })
})
