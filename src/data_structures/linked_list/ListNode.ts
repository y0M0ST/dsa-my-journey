/**
 * Definition for singly-linked list (Cấu trúc dữ liệu Node cho Danh sách liên kết đơn chuẩn LeetCode).
 */
export class ListNode {
    val: number
    next: ListNode | null

    constructor(val: number = 0, next: ListNode | null = null) {
        this.val = val
        this.next = next
    }
}

/**
 * Chuyển mảng số nguyên thành danh sách liên kết đơn.
 * @param arr Mảng số nguyên đầu vào
 * @returns Node đầu (head) của danh sách liên kết, hoặc null nếu mảng rỗng
 */
export function arrayToList(arr: number[]): ListNode | null {
    if (!arr || arr.length === 0) return null

    const dummy = new ListNode(0)
    let current = dummy

    for (const val of arr) {
        current.next = new ListNode(val)
        current = current.next
    }

    return dummy.next
}

/**
 * Chuyển danh sách liên kết đơn thành mảng số nguyên.
 * Có cơ chế bảo vệ chống lặp vô hạn (Cycle Protection) tối đa 100,000 phần tử.
 * @param head Node đầu của danh sách liên kết
 * @returns Mảng các giá trị trong danh sách
 */
export function listToArray(head: ListNode | null): number[] {
    const result: number[] = []
    let current = head
    let steps = 0
    const MAX_STEPS = 100_000

    while (current !== null) {
        if (steps++ >= MAX_STEPS) {
            throw new Error(
                'Phát hiện chu trình lặp vô tận khi chuyển đổi ListNode sang Array!'
            )
        }
        result.push(current.val)
        current = current.next
    }

    return result
}

/**
 * Helper tạo danh sách liên kết có thể chứa chu trình phục vụ kiểm thử.
 * @param values Mảng giá trị các node
 * @param pos Vị trí index node mà đuôi trỏ về (-1 nếu là danh sách không có chu trình)
 * @returns Đối tượng chứa head và con trỏ tới cycleNode (nếu có)
 */
export function createLinkedListWithCycle(
    values: number[],
    pos: number
): { head: ListNode | null; cycleNode: ListNode | null } {
    if (!values || values.length === 0) {
        return { head: null, cycleNode: null }
    }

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

/**
 * Helper tiện ích trả về trực tiếp head của danh sách có chu trình.
 * @param values Mảng giá trị các node
 * @param pos Vị trí index node mà đuôi trỏ về (-1 nếu không có chu trình)
 * @returns Node đầu (head) của danh sách
 */
export function createCycleList(values: number[], pos: number): ListNode | null {
    return createLinkedListWithCycle(values, pos).head
}

