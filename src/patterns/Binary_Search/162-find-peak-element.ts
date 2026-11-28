/**
 * Problem: 162-find-peak-element (Find Peak Element)
 * Pattern: Binary_Search (Template 2: Slope / Hill Climbing Invariant)
 *
 * Yêu cầu:
 *   - Phần tử đỉnh (Peak Element) là phần tử lớn hơn hẳn các phần tử liền kề nó.
 *   - Giả định biên: nums[-1] = nums[n] = -∞.
 *   - Mảng thỏa mãn tính chất quan trọng: nums[i] != nums[i + 1] với mọi i.
 *   - Yêu cầu thuật toán chạy trong O(log n) thời gian.
 *
 * Nguyên lý Gradient / Leo đồi (Hill Climbing Invariant):
 *   - Mặc dù mảng không được sắp xếp toàn cục (Not globally sorted), ta vẫn áp dụng
 *     được Binary Search nhờ quan hệ đạo hàm / độ dốc cục bộ giữa 2 phần tử kề nhau:
 *     + Nếu nums[mid] < nums[mid + 1]: Đồ thị đang dốc lên về phía bên phải. Vì biên
 *       phải nums[n] = -∞, chắc chắn luôn tồn tại ít nhất 1 đỉnh nằm trong nửa [mid + 1..right].
 *       -> Di chuyển con trỏ trái: left = mid + 1.
 *     + Nếu nums[mid] > nums[mid + 1]: Đồ thị đang đổ dốc xuống về phía bên phải. Đỉnh
 *       có thể là chính mid hoặc nằm ở sườn dốc bên trái [left..mid].
 *       -> Thu hẹp con trỏ phải: right = mid.
 *   - Khi left === right, không gian tìm kiếm hội tụ về đúng 1 đỉnh cục bộ!
 *
 * Complexity:
 *   - Time: O(log n)
 *   - Space: O(1)
 */

/**
 * Giải pháp tối ưu: Binary Search theo độ dốc (Template 2 - `left < right`)
 * @param nums - Mảng số nguyên với các phần tử kề nhau đôi một khác nhau
 * @returns Chỉ số index của một phần tử đỉnh bất kỳ
 */
export function findPeakElementBS(nums: number[]): number {
    const n = nums.length
    if (n <= 1) return 0

    let left = 0
    let right = n - 1

    while (left < right) {
        // Phép dịch bit không dấu: tương đương Math.floor((left + right) / 2)
        const mid = (left + right) >>> 1

        if (nums[mid]! < nums[mid + 1]!) {
            // Sườn dốc đi lên: Chắc chắn có đỉnh ở bên phải
            left = mid + 1
        } else {
            // Sườn dốc đi xuống: mid có thể là đỉnh hoặc đỉnh nằm bên trái
            right = mid
        }
    }

    // Khi left === right, con trỏ dừng tại đỉnh núi
    return left
}

/**
 * Giải pháp cơ bản (Baseline): Duyệt tuyến tính O(N)
 * @param nums - Mảng số nguyên
 * @returns Chỉ số index của đỉnh đầu tiên tìm thấy
 */
export function findPeakElementLinear(nums: number[]): number {
    const n = nums.length
    for (let i = 0; i < n - 1; i++) {
        if (nums[i]! > nums[i + 1]!) {
            return i
        }
    }
    return n - 1
}

// Export hàm chuẩn theo quy ước LeetCode
export const findPeakElement = findPeakElementBS
