/**
 * Problem: 977 - Squares of a Sorted Array
 * Pattern: Two_Pointers (Convergent Outside-In Squeeze & Backward Fill)
 *
 * Tầm quan trọng trong phỏng vấn Big Tech (Meta / Google):
 * - Bài toán kinh điển số 1 để kiểm tra phản xạ thuật toán Two Pointers trên mảng số nguyên hỗn hợp (âm và dương).
 * - Cạm bẫy tư duy:
 *   Bình phương tất cả các số rồi gọi hàm `sort()` tốn $O(N \log N)$.
 *   Người phỏng vấn Meta luôn yêu cầu giải quyết trong đúng $O(N)$ thời gian!
 *
 * Bản chất toán học & Bất biến hai đầu (Outside-In Extremum Invariant):
 * - Mảng ban đầu đã được sắp xếp tăng dần, nhưng chứa cả số âm:
 *   Ví dụ: `[-4, -1, 0, 3, 10]`
 * - Vì $(-x)^2 = x^2$, giá trị bình phương lớn nhất BẮT BUỘC phải nằm ở một trong hai đầu:
 *   Hoặc là số âm có trị tuyệt đối lớn nhất ở đầu bên trái (`left = 0`),
 *   hoặc là số dương lớn nhất ở đầu bên phải (`right = n - 1`).
 * - Giá trị bình phương nhỏ nhất luôn quy tụ về gần số $0$ ở giữa mảng.
 * - Chiến lược:
 *   1. Dùng hai con trỏ `left` và `right` ở 2 đầu ép vào giữa.
 *   2. So sánh `nums[left]^2` và `nums[right]^2`. Số nào lớn hơn thì đặt vào vị trí CUỐI CÙNG
 *      của mảng kết quả (`pos = n - 1` đi giật lùi về $0$).
 *   3. Thu hẹp con trỏ tương ứng: `left++` hoặc `right--`.
 *
 * Đánh giá độ phức tạp:
 * 1. Two Pointers Convergent Fill: Time $O(N)$, Space $O(1)$ auxiliary (kết quả không tính).
 * 2. Square + Native Sort: Time $O(N \log N)$, Space $O(N)$.
 */

/**
 * Cách 1: Hai con trỏ ép biên từ ngoài vào trong, điền ngược mảng kết quả (Optimal).
 *
 * @param nums Mảng số nguyên đã sắp xếp tăng dần
 * @returns Mảng bình phương đã sắp xếp tăng dần
 */
export function sortedSquaresTwoPointers(nums: number[]): number[] {
    const n = nums.length
    const result = new Array<number>(n)
    let left = 0
    let right = n - 1
    let pos = n - 1

    while (left <= right) {
        const leftVal = nums[left]!
        const rightVal = nums[right]!
        const leftSq = leftVal * leftVal
        const rightSq = rightVal * rightVal

        if (leftSq > rightSq) {
            result[pos] = leftSq
            left++
        } else {
            result[pos] = rightSq
            right--
        }
        pos--
    }

    return result
}

/**
 * Cách 2: Bình phương rồi sắp xếp thông thường (Baseline O(N log N)).
 *
 * @param nums Mảng số nguyên
 * @returns Mảng bình phương
 */
export function sortedSquaresSorting(nums: number[]): number[] {
    return nums.map((x) => x * x).sort((a, b) => a - b)
}

/**
 * Hàm giải chính theo chuẩn LeetCode 977.
 * Mặc định sử dụng thuật toán Two Pointers O(N).
 */
export const sortedSquares = sortedSquaresTwoPointers
