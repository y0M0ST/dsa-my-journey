import { describe, it, expect } from 'vitest'
import {
    ListNode,
    createCycleList,
} from '../../data_structures/linked_list/ListNode.js'
import { hasCycle, hasCycleFloyd, hasCycleSet } from './141-linked-list-cycle.js'

describe('Pattern: Linked_List -> 141-linked-list-cycle', () => {
    const implementations = [
        { name: 'hasCycle (Default)', fn: hasCycle },
        { name: 'hasCycleFloyd (O(1) Space)', fn: hasCycleFloyd },
        { name: 'hasCycleSet (O(N) Space)', fn: hasCycleSet },
    ]

    describe.each(implementations)('$name', ({ fn }) => {
        it('phát hiện chu trình tại vị trí pos = 1 trong mảng [3, 2, 0, -4]', () => {
            const head = createCycleList([3, 2, 0, -4], 1)
            expect(fn(head)).toBe(true)
        })

        it('phát hiện chu trình tại vị trí pos = 0 trong mảng [1, 2]', () => {
            const head = createCycleList([1, 2], 0)
            expect(fn(head)).toBe(true)
        })

        it('trả về false khi danh sách 1 node không có chu trình pos = -1', () => {
            const head = createCycleList([1], -1)
            expect(fn(head)).toBe(false)
        })

        it('phát hiện chu trình tự trỏ vào chính mình (self-loop) pos = 0 với 1 node [1]', () => {
            const head = createCycleList([1], 0)
            expect(fn(head)).toBe(true)
        })

        it('trả về false với danh sách rỗng null', () => {
            expect(fn(null)).toBe(false)
        })

        it('trả về false với danh sách tuyến tính dài không có chu trình', () => {
            const head = createCycleList([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], -1)
            expect(fn(head)).toBe(false)
        })

        it('phát hiện chu trình lớn khi node cuối nối về node giữa (pos = 5)', () => {
            const head = createCycleList([10, 20, 30, 40, 50, 60, 70, 80], 5)
            expect(fn(head)).toBe(true)
        })
    })

    describe('Equivalence Check between Floyd and Set tracking', () => {
        it('cả hai phương pháp đồng nhất kết quả trên các cấu hình khác nhau', () => {
            const configs = [
                { vals: [1, 2, 3], pos: -1 },
                { vals: [1, 2, 3], pos: 0 },
                { vals: [1, 2, 3], pos: 2 },
                { vals: [5], pos: -1 },
                { vals: [5], pos: 0 },
                { vals: [], pos: -1 },
            ]

            for (const { vals, pos } of configs) {
                const h1 = createCycleList(vals, pos)
                const h2 = createCycleList(vals, pos)
                expect(hasCycleFloyd(h1)).toBe(hasCycleSet(h2))
            }
        })
    })
})
