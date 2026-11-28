import { describe, it, expect } from 'vitest'
import {
    missingNumber,
    missingNumberXOR,
    missingNumberGauss,
    missingNumberCyclicSort,
} from './268-missing-number.js'

describe('Pattern: Bitwise_Manipulation -> 268-missing-number', () => {
    const implementations = [
        { name: 'missingNumber (Default)', fn: missingNumber },
        { name: 'missingNumberXOR (Bit Cancellation O(1))', fn: missingNumberXOR },
        { name: 'missingNumberGauss (Math Summation O(1))', fn: missingNumberGauss },
        { name: 'missingNumberCyclicSort (In-place Cyclic Sort)', fn: missingNumberCyclicSort },
    ]

    describe.each(implementations)('$name', ({ fn }) => {
        it('tìm đúng số 2 bị thiếu trong mảng [3, 0, 1]', () => {
            expect(fn([3, 0, 1])).toBe(2)
        })

        it('tìm đúng số 2 bị thiếu trong mảng [0, 1]', () => {
            expect(fn([0, 1])).toBe(2)
        })

        it('tìm đúng số 8 bị thiếu trong mảng [9, 6, 4, 2, 3, 5, 7, 0, 1]', () => {
            expect(fn([9, 6, 4, 2, 3, 5, 7, 0, 1])).toBe(8)
        })

        it('tìm đúng số 0 bị thiếu khi mảng bắt đầu từ 1: [1]', () => {
            expect(fn([1])).toBe(0)
        })

        it('tìm đúng số n bị thiếu khi mảng gồm từ 0 đến n-1: [0]', () => {
            expect(fn([0])).toBe(1)
        })

        it('xử lý mảng lớn có thứ tự ngẫu nhiên', () => {
            const arr = [0, 1, 2, 4, 5, 6, 7]
            expect(fn(arr)).toBe(3)
        })
    })

    describe('3-way Equivalence Check', () => {
        it('cả 3 phương pháp đều đồng nhất kết quả trên các cấu hình mảng', () => {
            const datasets = [
                [0],
                [1],
                [0, 1],
                [3, 0, 1],
                [9, 6, 4, 2, 3, 5, 7, 0, 1],
                [10, 9, 8, 7, 6, 4, 3, 2, 1, 0],
            ]

            for (const data of datasets) {
                const x = missingNumberXOR(data)
                const g = missingNumberGauss(data)
                const c = missingNumberCyclicSort(data)

                expect(x).toBe(g)
                expect(c).toBe(g)
            }
        })
    })
})
