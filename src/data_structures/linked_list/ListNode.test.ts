import { describe, expect, it } from 'vitest'
import {
    ListNode,
    arrayToList,
    createLinkedListWithCycle,
    listToArray,
} from './ListNode.js'

describe('Data Structure: ListNode Architecture and Helpers', () => {
    describe('ListNode Instantiation', () => {
        it('should instantiate with default values (val = 0, next = null)', () => {
            const node = new ListNode()
            expect(node.val).toBe(0)
            expect(node.next).toBeNull()
        })

        it('should instantiate with provided values', () => {
            const child = new ListNode(20)
            const parent = new ListNode(10, child)
            expect(parent.val).toBe(10)
            expect(parent.next).toBe(child)
            expect(parent.next?.val).toBe(20)
        })
    })

    describe('arrayToList and listToArray Bidirectional Mapping', () => {
        it('should return null when converting empty array to list', () => {
            expect(arrayToList([])).toBeNull()
        })

        it('should return empty array when converting null head to array', () => {
            expect(listToArray(null)).toEqual([])
        })

        it('should correctly round-trip convert array to linked list and back', () => {
            const cases = [
                [1],
                [1, 2, 3, 4, 5],
                [-5, 0, 15, -100, 42],
            ]

            for (const input of cases) {
                const list = arrayToList(input)
                const reconstructed = listToArray(list)
                expect(reconstructed).toEqual(input)
            }
        })
    })

    describe('createLinkedListWithCycle', () => {
        it('should return nulls when input array is empty', () => {
            const { head, cycleNode } = createLinkedListWithCycle([], -1)
            expect(head).toBeNull()
            expect(cycleNode).toBeNull()
        })

        it('should create acyclic list when pos is -1', () => {
            const { head, cycleNode } = createLinkedListWithCycle([1, 2, 3], -1)
            expect(cycleNode).toBeNull()
            expect(listToArray(head)).toEqual([1, 2, 3])
        })

        it('should create cycle pointing to the specified index', () => {
            const { head, cycleNode } = createLinkedListWithCycle([3, 2, 0, -4], 1)
            expect(cycleNode).not.toBeNull()
            expect(cycleNode?.val).toBe(2)

            // Đi theo đuôi để kiểm tra con trỏ chu trình
            let curr = head
            for (let i = 0; i < 3; i++) {
                curr = curr!.next
            }
            expect(curr!.next).toBe(cycleNode)
        })

        it('should throw error when listToArray encounters an infinite cycle', () => {
            const { head } = createLinkedListWithCycle([1, 2], 0)
            expect(() => listToArray(head)).toThrow(
                'Phát hiện chu trình lặp vô tận'
            )
        })
    })
})
