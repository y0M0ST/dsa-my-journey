/**
 * Problem: 142 - Linked List Cycle II
 * Pattern: Linked_List (Floyd's Tortoise & Hare Cycle Entrance & Mathematical Invariant)
 *
 * Tầm quan trọng trong phỏng vấn Big Tech (Meta / Google):
 * - Đây là phần tiếp nối nâng cao của LC 141, kiểm tra khả năng lập luận toán học
 *   về chu trình và quan hệ khoảng cách giữa các con trỏ.
 * - Thách thức: Không được sửa đổi danh sách liên kết, phải tìm chính xác node bắt đầu chu trình
 *   với độ phức tạp không gian bộ nhớ $O(1)$ tuyệt đối!
 *
 * Chứng minh toán học thuật toán Floyd's Cycle Detection II:
 * 1. Gọi:
 *    - $a$: Khoảng cách từ `head` đến điểm bắt đầu chu trình (Entrance).
 *    - $b$: Khoảng cách từ Entrance đến điểm gặp nhau đầu tiên giữa Rùa và Thỏ (Meeting Point).
 *    - $c$: Khoảng cách còn lại từ Meeting Point quay trở lại Entrance.
 *    - Chu vi chu trình: $C = b + c$.
 * 2. Khi Rùa và Thỏ gặp nhau lần đầu tiên:
 *    - Rùa đã đi: $d_{\text{slow}} = a + b$.
 *    - Thỏ đã đi: $d_{\text{fast}} = a + b + nC$ (với $n \ge 1$ là số vòng Thỏ đã chạy).
 *    - Vì vận tốc của Thỏ gấp đôi Rùa ($v_{\text{fast}} = 2 \cdot v_{\text{slow}}$):
 *      $$2(a + b) = a + b + nC \implies a + b = nC \implies a = nC - b = (n - 1)C + c$$
 * 3. Ý nghĩa công thức $a = (n - 1)C + c$:
 *    - Khoảng cách từ `head` đến Entrance ($a$) BẰNG CHÍNH XÁC khoảng cách từ Meeting Point đến Entrance ($c$)
 *      cộng thêm một số nguyên lần chu vi $(n - 1)C$!
 *    - Do đó, nếu ta đặt một con trỏ `p1` quay về `head`, và giữ `p2` tại Meeting Point,
 *      rồi cho cả hai cùng đi với vận tốc 1 bước mỗi lượt:
 *      Chúng BẮT BUỘC sẽ chạm nhau tại đúng cổng vào của chu trình (Entrance)!
 *
 * Đánh giá độ phức tạp:
 * 1. Floyd's Algorithm with Pointer Reset: Time $O(N)$, Space $O(1)$.
 * 2. Set Reference Tracking: Time $O(N)$, Space $O(N)$.
 */

import { ListNode } from '../../data_structures/linked_list/ListNode.js'

/**
 * Cách 1: Thuật toán Floyd's Tortoise and Hare với kỹ thuật Reset con trỏ về Head (Optimal).
 *
 * @param head Node đầu của danh sách liên kết
 * @returns Node bắt đầu chu trình hoặc null nếu không có chu trình
 */
export function detectCycleFloyd(head: ListNode | null): ListNode | null {
    if (head === null || head.next === null) {
        return null
    }

    let slow: ListNode | null = head
    let fast: ListNode | null = head

    // Bước 1: Tìm điểm gặp nhau giữa Rùa và Thỏ
    while (fast !== null && fast.next !== null) {
        slow = slow!.next
        fast = fast.next.next

        if (slow === fast) {
            // Bước 2: Reset một con trỏ về head, con trỏ kia giữ nguyên tại điểm gặp nhau
            let entry: ListNode | null = head

            while (entry !== slow) {
                entry = entry!.next
                slow = slow!.next
            }

            // Giao điểm chính là điểm bắt đầu chu trình!
            return entry
        }
    }

    return null
}

/**
 * Cách 2: Lưu vết con trỏ bằng Hash Set (Set Memory Tracking).
 *
 * @param head Node đầu danh sách
 * @returns Node bắt đầu chu trình
 */
export function detectCycleSet(head: ListNode | null): ListNode | null {
    const visited = new Set<ListNode>()
    let current: ListNode | null = head

    while (current !== null) {
        if (visited.has(current)) {
            return current
        }
        visited.add(current)
        current = current.next
    }

    return null
}

/**
 * Hàm giải chính theo chuẩn LeetCode 142.
 * Mặc định sử dụng thuật toán Floyd O(1) Space.
 */
export const detectCycle = detectCycleFloyd
