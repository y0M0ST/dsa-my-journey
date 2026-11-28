/**
 * Problem: 66-plus-one (Plus One)
 * Pattern: Implementation / Array Traversal (In-Place Carry Propagation)
 *
 * Yêu cầu:
 *   - Cho một số nguyên lớn biểu diễn dưới dạng mảng các chữ số `digits`.
 *   - Cộng thêm 1 vào số đó và trả về mảng kết quả.
 *   - Ràng buộc: digits không chứa số 0 ở đầu (ngoại trừ số 0 đơn lẻ).
 *
 * Time Complexity:
 *   - Best Case: O(1) khi chữ số cuối cùng < 9 (ví dụ: [1, 2, 3] -> [1, 2, 4]).
 *   - Worst Case: O(N) khi toàn bộ mảng là số 9 (hiệu ứng domino: [9, 9, 9] -> [1, 0, 0, 0]).
 *
 * Space Complexity:
 *   - O(1) in-place modification khi không tràn viền.
 *   - O(N) cấp phát mảng mới khi toàn bộ mảng ban đầu là số 9.
 *
 * Tối ưu hóa hiệu năng V8 Engine:
 *   - CẤM dùng `digits.unshift(1)`: Trong JavaScript V8, `unshift()` bắt buộc dịch chuyển
 *     toàn bộ N phần tử sang phải và chuyển trạng thái Packed Elements thành Holey/Slow Array.
 *   - Thay vào đó, khi thoát khỏi vòng lặp (toàn bộ các chữ số đều là 9), khởi tạo trực tiếp
 *     mảng mới pre-allocated `new Array(len + 1).fill(0)` với `res[0] = 1`.
 */

/**
 * Cách 1: Duyệt ngược tại chỗ tối ưu hóa V8 (In-place Inward Squeeze & Pre-allocated Overflow).
 * @param digits Mảng chữ số
 * @returns Mảng kết quả sau khi cộng 1
 */
export function plusOneInPlace(digits: number[]): number[] {
    const len = digits.length

    // Duyệt ngược từ hàng đơn vị về hàng cao nhất
    for (let i = len - 1; i >= 0; i--) {
        if (digits[i]! < 9) {
            digits[i] += 1
            return digits
        }

        // Chữ số hiện tại là 9 -> chuyển thành 0 và tiếp tục truyền biến nhớ
        digits[i] = 0
    }

    // Nếu thoát vòng lặp, tất cả chữ số ban đầu đều là 9 (ví dụ [9, 9, 9])
    // Tối ưu V8: Tạo mảng mới pre-allocated thay vì unshift(1) tốn O(N) dịch chuyển
    const result = new Array(len + 1).fill(0)
    result[0] = 1
    return result
}

/**
 * Cách 2: Vòng lặp tường minh với biến nhớ carry (Explicit Carry Loop).
 * @param digits Mảng chữ số
 * @returns Mảng kết quả sau khi cộng 1
 */
export function plusOneCarryLoop(digits: number[]): number[] {
    const len = digits.length
    let carry = 1

    for (let i = len - 1; i >= 0 && carry > 0; i--) {
        const sum = digits[i]! + carry
        digits[i] = sum % 10
        carry = Math.floor(sum / 10)
    }

    if (carry > 0) {
        const result = new Array(len + 1).fill(0)
        result[0] = carry
        for (let i = 0; i < len; i++) {
            result[i + 1] = digits[i]!
        }
        return result
    }

    return digits
}

/**
 * Cách 3: BigInt Parsing Baseline (Thích hợp kiểm chứng đối chiếu).
 * @param digits Mảng chữ số
 * @returns Mảng kết quả sau khi cộng 1
 */
export function plusOneBigInt(digits: number[]): number[] {
    const bigNum = BigInt(digits.join('')) + 1n
    return bigNum.toString().split('').map(Number)
}

// Export hàm chính theo chuẩn LeetCode
export const plusOne = plusOneInPlace
