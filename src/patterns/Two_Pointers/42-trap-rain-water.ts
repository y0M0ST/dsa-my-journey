/**
 * Problem: 42-trap-rain-water (Trapping Rain Water - Trùm cuối Two Pointers / Monotonic Stack)
 * Pattern: Two_Pointers / Monotonic Stack / Dynamic Programming
 *
 * Yêu cầu:
 *   - Cho mảng số nguyên không âm `height` đại diện cho bản đồ độ cao địa hình,
 *     trong đó chiều rộng mỗi cột là 1.
 *   - Tính toán lượng nước mưa có thể đọng lại sau khi mưa.
 *
 * So sánh 3 trường phái giải thuật kinh điển:
 *
 * 1. Phương pháp Hai con trỏ đối hướng (Two Pointers - Tối ưu cực hạn O(1) Memory):
 *    - Time: O(N)
 *    - Space: O(1)
 *    - Bản chất toán học: Lượng nước đọng tại cột i chỉ phụ thuộc vào `min(leftMax, rightMax) - height[i]`.
 *      Nếu `leftMax < rightMax`, độ cao của bức tường bên trái chắc chắn là giới hạn thắt cổ chai (bottleneck),
 *      bất kể ở giữa có những cột nào cao hơn nữa. Ta hoàn toàn tự tin tính được nước tại con trỏ `left`!
 *
 * 2. Phương pháp Quy hoạch động mảng tiền tố / hậu tố (Prefix & Suffix Max Array):
 *    - Time: O(N)
 *    - Space: O(N)
 *    - Tính trước `leftMax[i] = max(height[0..i])` và `rightMax[i] = max(height[i..n-1])`.
 *    - Lượng nước = `sum(min(leftMax[i], rightMax[i]) - height[i])`.
 *
 * 3. Phương pháp Monotonic Decreasing Stack (Duyệt theo từng lớp nước nằm ngang):
 *    - Time: O(N)
 *    - Space: O(N)
 *    - Lưu trữ chỉ số index của các cột có chiều cao giảm dần.
 *    - Khi gặp cột cao hơn đỉnh stack, ta tìm thấy đáy hồ nước (`bottom`) và hai bờ chặn
 *      trái/phải, tính lượng nước đọng nằm ngang: `distance * (min(leftBound, rightBound) - bottom)`.
 */

/**
 * Cách 1: Hai con trỏ đối hướng duyệt dọc từng cột (Two Pointers - O(N) Time, O(1) Space).
 * @param height Mảng độ cao các cột
 * @returns Tổng thể tích nước mưa giữ lại được
 */
export function trapRainWaterTwoPointers(height: number[]): number {
    if (!height || height.length < 3) return 0

    let left = 0
    let right = height.length - 1
    let leftMax = height[left]!
    let rightMax = height[right]!
    let totalWater = 0

    while (left < right) {
        if (leftMax < rightMax) {
            left++
            const current = height[left]!
            if (current >= leftMax) {
                leftMax = current
            } else {
                totalWater += leftMax - current
            }
        } else {
            right--
            const current = height[right]!
            if (current >= rightMax) {
                rightMax = current
            } else {
                totalWater += rightMax - current
            }
        }
    }

    return totalWater
}

/**
 * Cách 2: Quy hoạch động 2 chiều Prefix/Suffix Max (O(N) Time, O(N) Space).
 * @param height Mảng độ cao các cột
 * @returns Tổng thể tích nước mưa giữ lại được
 */
export function trapRainWaterDP(height: number[]): number {
    const n = height.length
    if (n < 3) return 0

    const leftMax = new Int32Array(n)
    const rightMax = new Int32Array(n)

    leftMax[0] = height[0]!
    for (let i = 1; i < n; i++) {
        leftMax[i] = Math.max(leftMax[i - 1]!, height[i]!)
    }

    rightMax[n - 1] = height[n - 1]!
    for (let i = n - 2; i >= 0; i--) {
        rightMax[i] = Math.max(rightMax[i + 1]!, height[i]!)
    }

    let totalWater = 0
    for (let i = 0; i < n; i++) {
        const bound = Math.min(leftMax[i]!, rightMax[i]!)
        if (bound > height[i]!) {
            totalWater += bound - height[i]!
        }
    }

    return totalWater
}

/**
 * Cách 3: Monotonic Decreasing Stack tính theo lớp nước ngang (O(N) Time, O(N) Space).
 * @param height Mảng độ cao các cột
 * @returns Tổng thể tích nước mưa giữ lại được
 */
export function trapRainWaterMonotonicStack(height: number[]): number {
    const n = height.length
    if (n < 3) return 0

    let totalWater = 0
    const stack: number[] = []

    for (let i = 0; i < n; i++) {
        while (stack.length > 0 && height[i]! > height[stack[stack.length - 1]!]!) {
            const bottomIdx = stack.pop()!

            // Nếu stack rỗng, không có bờ tường bên trái để giữ nước
            if (stack.length === 0) break

            const leftIdx = stack[stack.length - 1]!
            const distance = i - leftIdx - 1
            const boundedHeight =
                Math.min(height[leftIdx]!, height[i]!) - height[bottomIdx]!

            totalWater += distance * boundedHeight
        }

        stack.push(i)
    }

    return totalWater
}

// Export hàm chính theo chuẩn LeetCode 42
export const trapRainWater = trapRainWaterTwoPointers
export const trap = trapRainWaterTwoPointers
