/**
 * Problem: 136-single-number (Single Number)
 * Pattern: Bitwise_Manipulation (XOR Bit Cancellation / Abelian Group Identity)
 *
 * Yêu cầu:
 *   - Cho mảng số nguyên nums trong đó mọi phần tử đều xuất hiện 2 lần, ngoại trừ DUY NHẤT một phần tử xuất hiện 1 lần.
 *   - Tìm phần tử đơn độc đó.
 *   - Ràng buộc: Thời gian O(N) và KHÔNG gian bộ nhớ O(1).
 *
 * Bản chất toán học của phép toán XOR (Abelian Group):
 *   Phép XOR (ký hiệu ^ hoặc ⊕) thỏa mãn 4 tính chất đại số quan trọng:
 *   1. Giao hoán (Commutative): a ⊕ b = b ⊕ a
 *   2. Kết hợp (Associative): (a ⊕ b) ⊕ c = a ⊕ (b ⊕ c)
 *   3. Phần tử đơn vị (Identity Element): a ⊕ 0 = a
 *   4. Tự nghịch đảo (Self-Inverse): a ⊕ a = 0
 *
 *   Do đó, khi XOR tất cả các phần tử trong mảng:
 *   (a1 ⊕ a1) ⊕ (a2 ⊕ a2) ⊕ ... ⊕ (ak ⊕ ak) ⊕ target
 *   = 0 ⊕ 0 ⊕ ... ⊕ 0 ⊕ target
 *   = target
 *
 * Complexity:
 *   - Time: O(N)
 *   - Space: O(1)
 */

/**
 * Cách 1: Bitwise XOR Invariant (Tối ưu tuyệt đối O(1) Memory).
 * @param nums Mảng số nguyên
 * @returns Phần tử duy nhất xuất hiện 1 lần
 */
export function singleNumberXOR(nums: number[]): number {
    let result = 0
    for (let i = 0; i < nums.length; i++) {
        result ^= nums[i]!
    }
    return result
}

/**
 * Cách 2: Toán học đại số tập hợp 2 * sum(Set) - sum(nums).
 * Lưu ý: Có nguy cơ tràn số nếu mảng có các số cực lớn, tốn O(N) bộ nhớ Heap.
 * @param nums Mảng số nguyên
 * @returns Phần tử duy nhất xuất hiện 1 lần
 */
export function singleNumberSetMath(nums: number[]): number {
    const uniqueSet = new Set<number>(nums)
    let setSum = 0
    for (const val of uniqueSet) {
        setSum += val
    }

    let totalSum = 0
    for (let i = 0; i < nums.length; i++) {
        totalSum += nums[i]!
    }

    return 2 * setSum - totalSum
}

/**
 * Cách 3: Bảng băm đếm tần suất (Hash Map Frequency Baseline).
 * @param nums Mảng số nguyên
 * @returns Phần tử duy nhất xuất hiện 1 lần
 */
export function singleNumberHash(nums: number[]): number {
    const counts = new Map<number, number>()
    for (const num of nums) {
        counts.set(num, (counts.get(num) ?? 0) + 1)
    }

    for (const [num, freq] of counts.entries()) {
        if (freq === 1) return num
    }

    return 0
}

// Export hàm chính theo chuẩn LeetCode
export const singleNumber = singleNumberXOR
