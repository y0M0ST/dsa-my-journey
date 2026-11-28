import { describe, it, expect } from 'vitest'
import {
    sortedSquares,
    sortedSquaresTwoPointers,
    sortedSquaresSorting,
} from './977-squares-of-a-sorted-array.js'

describe('Pattern: Two_Pointers -> 977-squares-of-a-sorted-array', () => {
    const implementations = [
        { name: 'sortedSquares (Default)', fn: sortedSquares },
        { name: 'sortedSquaresTwoPointers (O(N) Optimal)', fn: sortedSquaresTwoPointers },
        { name: 'sortedSquaresSorting (O(N log N) Baseline)', fn: sortedSquaresSorting },
    ]

    describe.each(implementations)('$name', ({ fn }) => {
        it('xử lý mảng hỗn hợp âm dương chuẩn: [-4, -1, 0, 3, 10] -> [0, 1, 9, 16, 100]', () => {
            expect(fn([-4, -1, 0, 3, 10])).toEqual([0, 1, 9, 16, 100])
        })

        it('xử lý mảng hỗn hợp khác: [-7, -3, 2, 3, 11] -> [4, 9, 9, 49, 121]', () => {
            expect(fn([-7, -3, 2, 3, 11])).toEqual([4, 9, 9, 49, 121])
        })

        it('xử lý mảng toàn số dương: [1, 2, 3, 4] -> [1, 4, 9, 16]', () => {
            expect(fn([1, 2, 3, 4])).toEqual([1, 4, 9, 16])
        })

        it('xử lý mảng toàn số âm: [-5, -3, -1] -> [1, 9, 25]', () => {
            expect(fn([-5, -3, -1])).toEqual([1, 9, 25])
        })

        it('xử lý mảng 1 phần tử âm: [-5] -> [25]', () => {
            expect(fn([-5])).toEqual([25])
        })

        it('xử lý mảng 1 phần tử dương: [3] -> [9]', () => {
            expect(fn([3])).toEqual([9])
        })

        it('xử lý mảng toàn số 0: [0, 0, 0] -> [0, 0, 0]', () => {
            expect(fn([0, 0, 0])).toEqual([0, 0, 0])
        })

        it('xử lý mảng đối xứng: [-2, -1, 0, 1, 2] -> [0, 1, 1, 4, 4]', () => {
            expect(fn([-2, -1, 0, 1, 2])).toEqual([0, 1, 1, 4, 4])
        })
    })

    describe('Equivalence Check', () => {
        it('hai phương pháp cho kết quả đồng nhất trên các mảng ngẫu nhiên', () => {
            const datasets = [
                [-10, -5, 0, 1, 2, 3],
                [-100, -50, -20, -10],
                [1, 5, 10, 20],
                [-3, -3, -1, 0, 0, 2, 4],
                [-1],
                [0],
            ]

            for (const data of datasets) {
                expect(sortedSquaresTwoPointers(data)).toEqual(sortedSquaresSorting(data))
            }
        })
    })
})
