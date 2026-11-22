/**
 * Problem: 3-longest-substring (Longest Substring Without Repeating Characters)
 * Pattern: Sliding_Window (Direct Index Jump / Frequency Array / Unicode Map)
 *
 * Time Complexity:
 *   - Best Case: O(1) khi chuỗi rỗng hoặc có 1 ký tự (Early Exit).
 *   - Average / Worst Case: O(N)
 *     + Duyệt qua chuỗi s đúng 1 lần bằng con trỏ right.
 *     + Con trỏ left nhảy cóc trực tiếp đến vị trí sau ký tự trùng lặp, không cần vòng lặp while co cửa sổ.
 *
 * Space Complexity:
 *   - ASCII Int32Array: O(1) với mảng kích thước cố định 128 bytes.
 *   - Map/Set: O(min(N, Σ)) hỗ trợ toàn bộ tập ký tự mở rộng (Unicode/Emojis/CJK).
 */

/**
 * Cách 1: Tối ưu hoá phần cứng với Int32Array(128) cho chuỗi mã ASCII chuẩn.
 * Tốc độ cực hạn trên V8 Engine nhờ truy cập trực tiếp mảng nguyên thủy liên tục trên RAM.
 *
 * @param s Chuỗi ký tự ASCII
 * @returns Độ dài chuỗi con dài nhất không có ký tự lặp lại
 */
export function lengthOfLongestSubstringASCII(s: string): number {
    const n = s.length
    if (n <= 1) return n

    const lastSeen = new Int32Array(128).fill(-1)
    let left = 0
    let maxLen = 0

    for (let right = 0; right < n; right++) {
        const code = s.charCodeAt(right)

        if (code < 128 && lastSeen[code]! >= left) {
            left = lastSeen[code]! + 1
        }

        if (code < 128) {
            lastSeen[code] = right
        }

        const currentLen = right - left + 1
        if (currentLen > maxLen) {
            maxLen = currentLen
        }
    }

    return maxLen
}

/**
 * Cách 2: Universal Map (Hỗ trợ toàn diện Unicode / Ký tự đặc biệt / Emojis).
 * Nhảy cóc vị trí left = map.get(char) + 1 trong O(1) trung bình.
 *
 * @param s Chuỗi ký tự bất kỳ
 * @returns Độ dài chuỗi con dài nhất
 */
export function lengthOfLongestSubstringMap(s: string): number {
    const n = s.length
    if (n <= 1) return n

    const lastSeen = new Map<string, number>()
    let left = 0
    let maxLen = 0

    for (let right = 0; right < n; right++) {
        const char = s[right]!
        const prevIndex = lastSeen.get(char)

        if (prevIndex !== undefined && prevIndex >= left) {
            left = prevIndex + 1
        }

        lastSeen.set(char, right)
        const currentLen = right - left + 1
        if (currentLen > maxLen) {
            maxLen = currentLen
        }
    }

    return maxLen
}

/**
 * Cách 3: Two Pointers co giãn cổ điển với Set (Shrinkable Window).
 * Con trỏ left tịnh tiến từng bước xoá ký tự cho đến khi cửa sổ hợp lệ.
 *
 * @param s Chuỗi ký tự
 * @returns Độ dài chuỗi con dài nhất
 */
export function lengthOfLongestSubstringSet(s: string): number {
    const n = s.length
    if (n <= 1) return n

    const window = new Set<string>()
    let left = 0
    let maxLen = 0

    for (let right = 0; right < n; right++) {
        const char = s[right]!
        while (window.has(char)) {
            window.delete(s[left]!)
            left++
        }
        window.add(char)
        const currentLen = right - left + 1
        if (currentLen > maxLen) {
            maxLen = currentLen
        }
    }

    return maxLen
}

/**
 * Hàm giải chính theo chuẩn LeetCode 3.
 * Tự động phân nhánh: nếu chuỗi chứa ký tự ngoài bảng ASCII sẽ dùng Map, ngược lại dùng Int32Array.
 */
export function lengthOfLongestSubstring(s: string): number {
    const n = s.length
    if (n <= 1) return n

    // Kiểm tra nhanh xem chuỗi có ký tự ngoài bảng ASCII chuẩn (< 128) không
    let isPureAscii = true
    for (let i = 0; i < n; i++) {
        if (s.charCodeAt(i) >= 128) {
            isPureAscii = false
            break
        }
    }

    return isPureAscii
        ? lengthOfLongestSubstringASCII(s)
        : lengthOfLongestSubstringMap(s)
}

// Export alias hỗ trợ các file test hoặc template generator
export const longestSubstring = lengthOfLongestSubstring
