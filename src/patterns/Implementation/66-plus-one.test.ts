import { describe, expect, it } from 'vitest'
import {
    plusOne,
    plusOneBigInt,
    plusOneCarryLoop,
    plusOneInPlace,
} from './66-plus-one.js'

describe('Pattern: Implementation -> 66-plus-one', () => {
    const testCases = [
        // 1. Case cơ bản: Không có nhớ
        { input: [1, 2, 3], expected: [1, 2, 4] },
        { input: [4, 3, 2, 1], expected: [4, 3, 2, 2] },

        // 2. Case nhớ 1 nhịp ở đuôi
        { input: [1, 2, 9], expected: [1, 3, 0] },

        // 3. Case mảng chỉ có 1 phần tử (tối thiểu theo constraint)
        { input: [0], expected: [1] },
        { input: [5], expected: [6] },

        // 4. Case "tràn viền" 1 phần tử
        { input: [9], expected: [1, 0] },

        // 5. Boss cuối: Toàn bộ là số 9 (buộc phải nới rộng size mảng thêm 1)
        { input: [9, 9, 9], expected: [1, 0, 0, 0] },

        // 6. Case nhớ liên hoàn domino nhưng ngắt quãng ở đầu
        { input: [8, 9, 9, 9], expected: [9, 0, 0, 0] },

        // 7. Case mảng lớn toàn số 9
        { input: [9, 9, 9, 9, 9], expected: [1, 0, 0, 0, 0, 0] },
    ]

    const implementations = [
        { name: 'plusOne (Default)', fn: plusOne },
        { name: 'plusOneInPlace (O(1) Memory)', fn: plusOneInPlace },
        { name: 'plusOneCarryLoop (Explicit Carry)', fn: plusOneCarryLoop },
        { name: 'plusOneBigInt (BigInt Baseline)', fn: plusOneBigInt },
    ]

    describe.each(implementations)('$name', ({ fn }) => {
        it.each(testCases)(
            'với input $input thì kết quả phải là $expected',
            ({ input, expected }) => {
                expect(fn([...input])).toStrictEqual(expected)
            }
        )
    })

    describe('In-place Modification & Memory Reference Invariant', () => {
        it('in-place modification: trả về đúng tham chiếu ban đầu khi không tràn viền', () => {
            const arr = [1, 2, 8]
            const res = plusOneInPlace(arr)
            expect(res).toBe(arr)
            expect(res).toStrictEqual([1, 2, 9])
        })

        it('3-way equivalence: cả 3 giải pháp cho kết quả đồng nhất trên số cực lớn', () => {
            const bigArray = [9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9]
            const expected = [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
            expect(plusOneInPlace([...bigArray])).toStrictEqual(expected)
            expect(plusOneCarryLoop([...bigArray])).toStrictEqual(expected)
            expect(plusOneBigInt([...bigArray])).toStrictEqual(expected)
        })
    })
})
