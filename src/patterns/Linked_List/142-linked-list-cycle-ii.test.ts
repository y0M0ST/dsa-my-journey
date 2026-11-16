import { describe, it, expect } from 'vitest'
import { ListNode } from '../../data_structures/linked_list/ListNode.js'
import {
    detectCycle,
    detectCycleFloyd,
    detectCycleSet,
} from './142-linked-list-cycle-ii.js'

function createLinkedListWithCycle(values: number[], pos: number): { head: ListNode | null; cycleNode: ListNode | null } {
    if (values.length === 0) return { head: null, cycleNode: null }

    const nodes: ListNode[] = values.map((val) => new ListNode(val))
    for (let i = 0; i < nodes.length - 1; i++) {
        nodes[i]!.next = nodes[i + 1]!
    }

    let cycleNode: ListNode | null = null
    if (pos >= 0 && pos < nodes.length) {
        cycleNode = nodes[pos]!
        nodes[nodes.length - 1]!.next = cycleNode
    }

    return { head: nodes[0]!, cycleNode }
}

describe('Pattern: Linked_List -> 142-linked-list-cycle-ii', () => {
    const implementations = [
        { name: 'detectCycle (Default)', fn: detectCycle },
        { name: 'detectCycleFloyd (O(1) Space)', fn: detectCycleFloyd },
        { name: 'detectCycleSet (O(N) Space)', fn: detectCycleSet },
    ]

    describe.each(implementations)('$name', ({ fn }) => {
        it('tìm đúng node bắt đầu chu trình tại pos = 1 trong [3, 2, 0, -4]', () => {
            const { head, cycleNode } = createLinkedListWithCycle([3, 2, 0, -4], 1)
            const result = fn(head)
            expect(result).toBe(cycleNode)
            expect(result?.val).toBe(2)
        })

        it('tìm đúng node bắt đầu chu trình tại pos = 0 trong [1, 2]', () => {
            const { head, cycleNode } = createLinkedListWithCycle([1, 2], 0)
            const result = fn(head)
            expect(result).toBe(cycleNode)
            expect(result?.val).toBe(1)
        })

        it('trả về null khi danh sách 1 node không có chu trình pos = -1', () => {
            const { head } = createLinkedListWithCycle([1], -1)
            expect(fn(head)).toBeNull()
        })

        it('tìm đúng node cho chu trình tự trỏ vào chính nó: pos = 0 với 1 phần tử [1]', () => {
            const { head, cycleNode } = createLinkedListWithCycle([1], 0)
            const result = fn(head)
            expect(result).toBe(cycleNode)
            expect(result?.val).toBe(1)
        })

        it('trả về null khi danh sách rỗng null', () => {
            expect(fn(null)).toBeNull()
        })

        it('trả về null khi danh sách dài hoàn toàn thẳng (acyclic list)', () => {
            const { head } = createLinkedListWithCycle([10, 20, 30, 40, 50], -1)
            expect(fn(head)).toBeNull()
        })

        it('tìm đúng node bắt đầu chu trình ở vị trí giữa danh sách dài: pos = 3 trong 7 nodes', () => {
            const { head, cycleNode } = createLinkedListWithCycle([1, 2, 3, 4, 5, 6, 7], 3)
            const result = fn(head)
            expect(result).toBe(cycleNode)
            expect(result?.val).toBe(4)
        })
    })

    describe('Equivalence Check', () => {
        it('cả hai phương pháp đồng nhất node trả về trên các kịch bản khác nhau', () => {
            const testConfigs = [
                { vals: [1, 2, 3, 4], pos: 2 },
                { vals: [5, 6, 7], pos: 0 },
                { vals: [1, 2, 3], pos: -1 },
                { vals: [99], pos: 0 },
                { vals: [99], pos: -1 },
                { vals: [], pos: -1 },
            ]

            for (const { vals, pos } of testConfigs) {
                const { head: h1 } = createLinkedListWithCycle(vals, pos)
                const { head: h2 } = createLinkedListWithCycle(vals, pos)

                const r1 = detectCycleFloyd(h1)
                const r2 = detectCycleSet(h2)

                if (r1 === null) {
                    expect(r2).toBeNull()
                } else {
                    expect(r1.val).toBe(r2?.val)
                }
            }
        })
    })
})
