/**
 * Problem: 231-power-of-two (Power of Two)
 * Pattern: Bitwise_Manipulation (Brian Kernighan / LSB Isolation / Modulo Invariant)
 *
 * Yêu cầu:
 *   - Cho số nguyên `n`, kiểm tra xem `n` có phải là lũy thừa của 2 hay không ($n = 2^x$).
 *   - Ràng buộc: -2^31 <= n <= 2^31 - 1. Yêu cầu thời gian O(1) và không gian O(1).
 *
 * Bản chất toán học của lũy thừa 2 trong hệ nhị phân (Binary Properties):
 *   Một số nguyên dương là lũy thừa của 2 khi và chỉ khi biểu diễn nhị phân của nó
 *   chứa DUY NHẤT một bit 1 (Ví dụ: 1 = 0001, 2 = 0010, 4 = 0100, 8 = 1000...).
 *
 * 3 Trường phái giải thuật O(1) Time, O(1) Space:
 *
 * 1. Brian Kernighan Trick (n & (n - 1) === 0):
 *    - Phép toán `n - 1` sẽ đảo ngược toàn bộ các bit từ bit 1 thấp nhất về bên phải thành 0 -> 1 và 1 -> 0.
 *    - Do đó, `n & (n - 1)` sẽ triệt tiêu bit 1 duy nhất đó. Nếu kết quả bằng 0 và n > 0 -> chắc chắn là lũy thừa của 2.
 *
 * 2. LSB Isolation (n & (-n) === n):
 *    - Trong biểu diễn bù hai (Two's Complement), số âm `-n = (~n) + 1`.
 *    - Phép toán `n & (-n)` cô lập bit 1 thấp nhất (Lowest Set Bit).
 *    - Nếu bit 1 thấp nhất đó chính bằng giá trị ban đầu của n -> n chỉ có đúng 1 bit 1!
 *
 * 3. Toán học ước số cực đại (Max Power of 2 Divisor):
 *    - Lũy thừa lớn nhất của 2 trong giới hạn số nguyên có dấu 32-bit là 2^30 = 1073741824.
 *    - Mọi lũy thừa của 2 đều phải là ước số của 2^30: `1073741824 % n === 0`.
 */

/**
 * Cách 1: Brian Kernighan Bit Removal (n & (n - 1) === 0).
 * @param n Số nguyên cần kiểm tra
 * @returns boolean true nếu n là lũy thừa của 2
 */
export function isPowerOfTwoKernighan(n: number): boolean {
    return n > 0 && (n & (n - 1)) === 0
}

/**
 * Cách 2: Cô lập bit 1 thấp nhất (Lowest Set Bit Isolation - n & (-n) === n).
 * @param n Số nguyên cần kiểm tra
 * @returns boolean true nếu n là lũy thừa của 2
 */
export function isPowerOfTwoLSB(n: number): boolean {
    return n > 0 && (n & -n) === n
}

/**
 * Cách 3: Ước số của 2^30 (Modulo Invariant - Không dùng vòng lặp hay đệ quy).
 * @param n Số nguyên cần kiểm tra
 * @returns boolean true nếu n là lũy thừa của 2
 */
export function isPowerOfTwoModulo(n: number): boolean {
    const MAX_POWER_OF_TWO = 1 << 30 // 1,073,741,824
    return n > 0 && MAX_POWER_OF_TWO % n === 0
}

// Export hàm chính theo chuẩn LeetCode 231
export const isPowerOfTwo = isPowerOfTwoKernighan
