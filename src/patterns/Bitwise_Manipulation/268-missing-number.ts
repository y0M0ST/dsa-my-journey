/**
 * Problem: 268 - Missing Number
 * Pattern: Bitwise_Manipulation (XOR Self-Inverse & Gauss Summation)
 *
 * Tầm quan trọng trong phỏng vấn Big Tech (Meta / Google):
 * - Đây là câu hỏi kinh điển kiểm tra tư duy tối ưu bộ nhớ $O(1)$ và chống tràn số (Overflow Resistance).
 * - Yêu cầu cốt lõi:
 *   1. Mảng chứa $n$ số phân biệt trong phạm vi $[0, n]$. Tìm số duy nhất bị thiếu.
 *   2. Đạt độ phức tạp thời gian tuyến tính $O(N)$ và không gian bộ nhớ phụ $O(1)$.
 *
 * Bản chất toán học:
 * 1. Phương pháp XOR Cancellation (Tối ưu tuyệt đối, miễn nhiễm tràn số):
 *    - Dựa trên 2 tính chất vàng của XOR: $x \oplus x = 0$ và $x \oplus 0 = x$.
 *    - Nếu ta XOR tất cả các chỉ số từ $0$ đến $n$ với tất cả các giá trị trong `nums`:
 *      $$\text{missing} = \left(\bigoplus_{i=0}^n i\right) \oplus \left(\bigoplus_{j=0}^{n-1} \text{nums}[j]\right)$$
 *    - Mọi số xuất hiện đủ 2 lần sẽ tự triệt tiêu thành 0. Số duy nhất xuất hiện 1 lần sẽ còn lại!
 * 2. Phương pháp Tổng Gauss (Gauss Summation):
 *    - Tổng lý thuyết từ $0$ đến $n$ là: $S = \frac{n(n + 1)}{2}$.
 *    - Số bị thiếu: $\text{missing} = S - \sum_{i=0}^{n-1} \text{nums}[i]$.
 *    - Lưu ý trong phỏng vấn: Với $n$ cực lớn trong C++/Java, $n(n+1)$ có thể bị tràn số nguyên 32-bit.
 *      Trong JavaScript kiểu số IEEE 754 có độ chính xác an toàn tới $2^{53} - 1$, nhưng XOR vẫn được đánh giá cao hơn vì thuần bitwise!
 * 3. Phương pháp Cyclic Sort (Sắp xếp theo chu kỳ tại chỗ):
 *    - Đưa mỗi phần tử $x$ về đúng vị trí `nums[x]`. Phần tử nào không thể về đúng chỗ chính là số thiếu.
 *
 * Đánh giá độ phức tạp:
 * 1. XOR: Time $O(N)$, Space $O(1)$.
 * 2. Gauss: Time $O(N)$, Space $O(1)$.
 * 3. Cyclic Sort: Time $O(N)$, Space $O(1)$ in-place.
 */

/**
 * Cách 1: Triệt tiêu bit bằng phép toán XOR (Optimal - Zero Overflow Risk).
 *
 * @param nums Mảng n số nguyên phân biệt trong khoảng [0, n]
 * @returns Số duy nhất còn thiếu
 */
export function missingNumberXOR(nums: number[]): number {
    const n = nums.length
    let xorSum = n

    for (let i = 0; i < n; i++) {
        xorSum ^= i ^ nums[i]!
    }

    return xorSum
}

/**
 * Cách 2: Công thức tính tổng dãy số tự nhiên của Gauss.
 *
 * @param nums Mảng số nguyên
 * @returns Số thiếu
 */
export function missingNumberGauss(nums: number[]): number {
    const n = nums.length
    const expectedSum = (n * (n + 1)) / 2
    let actualSum = 0

    for (let i = 0; i < n; i++) {
        actualSum += nums[i]!
    }

    return expectedSum - actualSum
}

/**
 * Cách 3: Sắp xếp theo chu kỳ tại chỗ (Cyclic Sort In-place Placement).
 *
 * @param nums Mảng số nguyên
 * @returns Số thiếu
 */
export function missingNumberCyclicSort(nums: number[]): number {
    const arr = [...nums]
    const n = arr.length
    let i = 0

    while (i < n) {
        const correctIdx = arr[i]!
        // Nếu giá trị nằm trong khoảng [0, n-1] và chưa ở đúng index của nó
        if (correctIdx < n && arr[i] !== arr[correctIdx]) {
            const temp = arr[i]!
            arr[i] = arr[correctIdx]!
            arr[correctIdx] = temp
        } else {
            i++
        }
    }

    // Tìm vị trí đầu tiên mà giá trị không bằng chỉ số
    for (let j = 0; j < n; j++) {
        if (arr[j] !== j) {
            return j
        }
    }

    return n
}

/**
 * Hàm giải chính theo chuẩn LeetCode 268.
 * Mặc định sử dụng thuật toán XOR triệt tiêu bit O(N) thời gian, O(1) bộ nhớ.
 */
export const missingNumber = missingNumberXOR
