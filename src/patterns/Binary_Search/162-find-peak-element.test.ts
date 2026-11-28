import { describe, expect, it } from 'vitest'
import {
    findPeakElement,
    findPeakElementBS,
    findPeakElementLinear,
} from './162-find-peak-element.js'

describe('162. Find Peak Element (Binary Search / Hill Climbing)', () => {
    /**
     * Hàm trợ giúp kiểm tra tính hợp lệ của đỉnh (Peak Invariant Verification)
     * nums[-1] = nums[n] = -∞
     */
    function isValidPeak(nums: number[], idx: number): boolean {
        if (idx < 0 || idx >= nums.length) return false
        const leftVal = idx === 0 ? -Infinity : nums[idx - 1]!
        const rightVal = idx === nums.length - 1 ? -Infinity : nums[idx + 1]!
        return nums[idx]! > leftVal && nums[idx]! > rightVal
    }

    describe('findPeakElementBS (O(log N) Binary Search)', () => {
        it('should correctly identify a single clear peak', () => {
            const nums = [1, 2, 3, 1]
            const peakIdx = findPeakElementBS(nums)
            expect(peakIdx).toBe(2)
            expect(isValidPeak(nums, peakIdx)).toBe(true)
        })

        it('should identify any valid peak in a multi-peak terrain', () => {
            const nums = [1, 2, 1, 3, 5, 6, 4]
            const peakIdx = findPeakElementBS(nums)
            // Cả index 1 (giá trị 2) và index 5 (giá trị 6) đều là đỉnh hợp lệ
            expect([1, 5]).toContain(peakIdx)
            expect(isValidPeak(nums, peakIdx)).toBe(true)
        })

        it('should handle single-element arrays (nums[-1] and nums[1] are -Infinity)', () => {
            const nums = [42]
            const peakIdx = findPeakElementBS(nums)
            expect(peakIdx).toBe(0)
            expect(isValidPeak(nums, peakIdx)).toBe(true)
        })

        it('should handle strictly increasing array where peak is at the last element', () => {
            const nums = [1, 2, 3, 4, 5, 6]
            const peakIdx = findPeakElementBS(nums)
            expect(peakIdx).toBe(5)
            expect(isValidPeak(nums, peakIdx)).toBe(true)
        })

        it('should handle strictly decreasing array where peak is at the first element', () => {
            const nums = [6, 5, 4, 3, 2, 1]
            const peakIdx = findPeakElementBS(nums)
            expect(peakIdx).toBe(0)
            expect(isValidPeak(nums, peakIdx)).toBe(true)
        })

        it('should handle two-element arrays correctly', () => {
            expect(findPeakElementBS([1, 2])).toBe(1)
            expect(findPeakElementBS([2, 1])).toBe(0)
        })

        it('should handle negative numbers and large integers correctly', () => {
            const nums = [-2147483648, -100, -500, 2147483647, 0]
            const peakIdx = findPeakElementBS(nums)
            expect(isValidPeak(nums, peakIdx)).toBe(true)
        })

        it('should handle complex alternating waves', () => {
            const nums = [1, 3, 2, 4, 2, 5, 3, 6, 2]
            const peakIdx = findPeakElementBS(nums)
            expect(isValidPeak(nums, peakIdx)).toBe(true)
        })
    })

    describe('findPeakElementLinear (O(N) Sequential Baseline)', () => {
        it('should find a valid peak across various test topologies', () => {
            const testCases = [
                [1, 2, 3, 1],
                [1, 2, 1, 3, 5, 6, 4],
                [1],
                [1, 2],
                [2, 1],
                [5, 4, 3, 2, 1],
                [1, 2, 3, 4, 5],
            ]

            for (const nums of testCases) {
                const peakIdx = findPeakElementLinear(nums)
                expect(isValidPeak(nums, peakIdx)).toBe(true)
            }
        })
    })

    describe('Default export and Consistency Checks', () => {
        it('should alias findPeakElement to findPeakElementBS', () => {
            expect(findPeakElement).toBe(findPeakElementBS)
        })

        it('should verify that all test cases yield valid peaks with the default export', () => {
            const inputs = [
                [1, 2, 3, 1],
                [1, 2, 1, 3, 5, 6, 4],
                [10, 20, 15, 2, 23, 90, 67],
                [-5, -2, -1, -3],
                [100],
            ]

            for (const nums of inputs) {
                const idx = findPeakElement(nums)
                expect(isValidPeak(nums, idx)).toBe(true)
            }
        })
    })
})
