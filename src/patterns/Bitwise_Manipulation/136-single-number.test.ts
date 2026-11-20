import { describe, expect, it } from 'vitest'
import {
    singleNumber,
    singleNumberHash,
    singleNumberSetMath,
    singleNumberXOR,
} from './136-single-number.js'

describe('Pattern: Bitwise_Manipulation -> 136-single-number', () => {
    const implementations = [
        { name: 'singleNumber (Default)', fn: singleNumber },
        { name: 'singleNumberXOR (Bitwise O(1) Space)', fn: singleNumberXOR },
        { name: 'singleNumberSetMath (Set Math O(N) Space)', fn: singleNumberSetMath },
        { name: 'singleNumberHash (Map Frequency O(N) Space)', fn: singleNumberHash },
    ]

    const testCases = [
        { input: [2, 2, 1], expected: 1 },
        { input: [4, 1, 2, 1, 2], expected: 4 },
        { input: [1], expected: 1 },
        { input: [0, 1, 0], expected: 1 },
        { input: [-1, -1, -2], expected: -2 },
        { input: [17, 12, 5, 12, 5, 9, 17], expected: 9 },
        { input: [1000000, -500, 1000000], expected: -500 },
    ]

    describe.each(implementations)('$name', ({ fn }) => {
        it.each(testCases)(
            'với input $input thì số duy nhất phải là $expected',
            ({ input, expected }) => {
                expect(fn(input)).toBe(expected)
            }
        )
    })

    describe('Equivalence and Invariant Checks', () => {
        it('cả 3 phương pháp cho kết quả đồng nhất trên mảng số lớn và số âm', () => {
            const arr = [-99999, 45, 123456, 45, -99999, 789, 789]
            expect(singleNumberXOR(arr)).toBe(123456)
            expect(singleNumberSetMath(arr)).toBe(123456)
            expect(singleNumberHash(arr)).toBe(123456)
        })
    })
})
