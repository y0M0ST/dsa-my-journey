import { describe, expect, it } from 'vitest'
import {
    isPowerOfTwo,
    isPowerOfTwoKernighan,
    isPowerOfTwoLSB,
    isPowerOfTwoModulo,
} from './231-power-of-two.js'

describe('Pattern: Bitwise_Manipulation -> 231-power-of-two', () => {
    const testCases = [
        // 1. Lũy thừa hợp lệ của 2
        { n: 1, expected: true, desc: '2^0 = 1' },
        { n: 2, expected: true, desc: '2^1 = 2' },
        { n: 4, expected: true, desc: '2^2 = 4' },
        { n: 8, expected: true, desc: '2^3 = 8' },
        { n: 16, expected: true, desc: '2^4 = 16' },
        { n: 1024, expected: true, desc: '2^10 = 1024' },
        { n: 1073741824, expected: true, desc: '2^30 = 1073741824' },

        // 2. Không phải lũy thừa của 2
        { n: 3, expected: false, desc: '3 không phải lũy thừa của 2' },
        { n: 5, expected: false, desc: '5 không phải lũy thừa của 2' },
        { n: 6, expected: false, desc: '6 = 2 * 3' },
        { n: 18, expected: false, desc: '18 = 2 * 9' },

        // 3. Số 0 và số âm (Edge cases cạm bẫy)
        { n: 0, expected: false, desc: '0 không phải lũy thừa của 2' },
        { n: -1, expected: false, desc: 'Số âm -1' },
        { n: -16, expected: false, desc: 'Số âm -16 (không phải lũy thừa của 2)' },
        { n: -2147483648, expected: false, desc: 'Giới hạn dưới -2^31' },
    ]

    const implementations = [
        { name: 'isPowerOfTwo (Default)', fn: isPowerOfTwo },
        { name: 'isPowerOfTwoKernighan (n & (n - 1))', fn: isPowerOfTwoKernighan },
        { name: 'isPowerOfTwoLSB (n & -n)', fn: isPowerOfTwoLSB },
        { name: 'isPowerOfTwoModulo (Max Power Divisor)', fn: isPowerOfTwoModulo },
    ]

    describe.each(implementations)('$name', ({ fn }) => {
        it.each(testCases)('$desc (n: $n -> expected: $expected)', ({ n, expected }) => {
            expect(fn(n)).toBe(expected)
        })
    })

    describe('Equivalence and Invariant Checks', () => {
        it('cả 3 phương pháp cho kết quả đồng nhất trên toàn bộ dải lũy thừa từ 2^0 đến 2^30', () => {
            for (let exp = 0; exp <= 30; exp++) {
                const val = 1 << exp
                expect(isPowerOfTwoKernighan(val)).toBe(true)
                expect(isPowerOfTwoLSB(val)).toBe(true)
                expect(isPowerOfTwoModulo(val)).toBe(true)
            }
        })
    })
})
