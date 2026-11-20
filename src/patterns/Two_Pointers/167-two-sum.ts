/**
 * Problem: 167-two-sum-ii-input-array-is-sorted (Two Sum II - Input Array Is Sorted)
 * Pattern: Two_Pointers (Convergent Pointers on Monotonic Array)
 *
 * Yêu cầu:
 *   - Mảng số nguyên `numbers` đã được sắp xếp tăng dần theo chỉ số bắt đầu từ 1 (1-indexed).
 *   - Tìm hai số sao cho tổng của chúng bằng đúng `target`.
 *   - Ràng buộc: Mỗi phần tử chỉ dùng đúng 1 lần, O(1) bộ nhớ phụ.
 *
 * Nguyên lý hai con trỏ đối đầu (Opposite-Direction Pointers):
 *   - Bắt đầu với `left = 0` và `right = n - 1`.
 *   - Tính `sum = numbers[left] + numbers[right]`:
 *     + Nếu `sum === target`: Tìm thấy cặp nghiệm -> trả về `[left + 1, right + 1]`.
 *     + Nếu `sum < target`: Vì mảng đã sort, để tăng tổng chỉ có cách duy nhất là tăng biên dưới: `left++`.
 *     + Nếu `sum > target`: Để giảm tổng chỉ có cách duy nhất là giảm biên trên: `right--`.
 *   - Tính đơn điệu loại trừ hoàn toàn không gian nghiệm con mà không cần duyệt $O(N^2)$.
 *
 * Complexity:
 *   - Time: O(N)
 *   - Space: O(1)
 */

/**
 * Cách 1: Hai con trỏ đối hướng (Convergent Two Pointers - Tối ưu O(N) thời gian, O(1) bộ nhớ).
 * @param numbers Mảng số nguyên đã sắp xếp
 * @param target Tổng mục tiêu cần tìm
 * @returns Mảng [index1, index2] theo chuẩn 1-indexed
 */
export function twoSumTwoPointers(numbers: number[], target: number): number[] {
    let left = 0
    let right = numbers.length - 1

    while (left < right) {
        const sum = numbers[left]! + numbers[right]!
        if (sum === target) {
            return [left + 1, right + 1]
        } else if (sum < target) {
            left++
        } else {
            right--
        }
    }

    return []
}

/**
 * Cách 2: Tìm kiếm nhị phân phần tử bù (Binary Search Complement - O(N log N) thời gian, O(1) bộ nhớ).
 * Phù hợp khi mảng cực lớn nhưng target nhỏ hoặc các số phân bố thưa.
 * @param numbers Mảng số nguyên đã sắp xếp
 * @param target Tổng mục tiêu cần tìm
 * @returns Mảng [index1, index2] theo chuẩn 1-indexed
 */
export function twoSumBinarySearch(numbers: number[], target: number): number[] {
    const n = numbers.length

    for (let i = 0; i < n - 1; i++) {
        const complement = target - numbers[i]!
        let low = i + 1
        let high = n - 1

        while (low <= high) {
            const mid = (low + high) >>> 1
            if (numbers[mid]! === complement) {
                return [i + 1, mid + 1]
            } else if (numbers[mid]! < complement) {
                low = mid + 1
            } else {
                high = mid - 1
            }
        }
    }

    return []
}

// Export hàm chính theo chuẩn LeetCode
export const twoSum = twoSumTwoPointers
export const twoSumSorted = twoSumTwoPointers
