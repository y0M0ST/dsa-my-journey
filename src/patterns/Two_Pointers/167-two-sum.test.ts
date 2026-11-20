import { describe, expect, it } from 'vitest'
import {
    twoSum,
    twoSumBinarySearch,
    twoSumTwoPointers,
} from './167-two-sum.js'

describe('Pattern: Two_Pointers -> 167-two-sum', () => {
    const implementations = [
        { name: 'twoSum (Default)', fn: twoSum },
        { name: 'twoSumTwoPointers (O(N) Time, O(1) Space)', fn: twoSumTwoPointers },
        { name: 'twoSumBinarySearch (O(N log N) Time, O(1) Space)', fn: twoSumBinarySearch },
    ]

    const testCases = [
        { numbers: [2, 7, 11, 15], target: 9, expected: [1, 2] },
        { numbers: [2, 3, 4], target: 6, expected: [1, 3] },
        { numbers: [-1, 0], target: -1, expected: [1, 2] },
        { numbers: [-5, -3, -1, 0, 2, 4], target: -8, expected: [1, 2] },
        { numbers: [0, 0, 3, 4], target: 0, expected: [1, 2] },
        { numbers: [1, 2, 3, 4, 4, 9], target: 8, expected: [4, 5] },
        { numbers: [-10, -5, 0, 3, 7], target: -2, expected: [2, 4] },
    ]

    describe.each(implementations)('$name', ({ fn }) => {
        it.each(testCases)(
            'với numbers = $numbers và target = $target thì kết quả phải là $expected',
            ({ numbers, target, expected }) => {
                expect(fn(numbers, target)).toStrictEqual(expected)
            }
        )

        it('trả về mảng rỗng khi không tồn tại cặp nghiệm', () => {
            expect(fn([1, 2, 3], 100)).toEqual([])
        })
    })

    describe('Equivalence and Edge Cases', () => {
        it('cả hai cách cho kết quả đồng nhất trên mảng có phần tử âm lớn', () => {
            const arr = [-1000, -500, -100, 0, 100, 500, 1000]
            expect(twoSumTwoPointers(arr, 0)).toEqual([1, 7])
            expect(twoSumBinarySearch(arr, 0)).toEqual([1, 7])
        })
    })
})
