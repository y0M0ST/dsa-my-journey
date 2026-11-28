import { describe, expect, it } from 'vitest'
import { DynamicArray } from './DynamicArray.js'

describe('Dynamic Array Architecture', () => {
    it('Quá trình mảng tự động phình to (Resizing)', () => {
        const myArr = new DynamicArray(2)
        expect(myArr.getCapacity()).toBe(2)

        myArr.push(10)
        myArr.push(20)
        expect(myArr.getCapacity()).toBe(2)

        myArr.push(30)
        expect(myArr.getCapacity()).toBe(4)
        expect(myArr.get(2)).toBe(30)

        myArr.push(40)
        myArr.push(50)
        expect(myArr.getCapacity()).toBe(8)
    })

    it('Thử nghiệm Pop và Get', () => {
        const myArr = new DynamicArray(2)
        myArr.push(100)
        myArr.push(200)

        expect(myArr.get(1)).toBe(200)

        const popped = myArr.pop()
        expect(popped).toBe(200)

        myArr.push(300)
        expect(myArr.get(1)).toBe(300)
    })

    it('Chèn phần tử vào vị trí bất kỳ (insert) và dịch chuyển mảng', () => {
        const arr = new DynamicArray<string>(2)
        arr.push('A')
        arr.push('C')

        arr.insert(1, 'B') // Chèn 'B' vào giữa 'A' và 'C'
        expect(arr.toArray()).toEqual(['A', 'B', 'C'])
        expect(arr.size()).toBe(3)
    })

    it('Xóa phần tử tại vị trí bất kỳ (remove) và dồn mảng', () => {
        const arr = new DynamicArray<number>(4)
        arr.push(10)
        arr.push(20)
        arr.push(30)
        arr.push(40)

        const removed = arr.remove(1) // Xóa 20
        expect(removed).toBe(20)
        expect(arr.toArray()).toEqual([10, 30, 40])
        expect(arr.size()).toBe(3)
    })

    it('Tự động thu gọn dung lượng (Shrinking) và shrinkToFit', () => {
        const arr = new DynamicArray<number>(8)
        for (let i = 0; i < 8; i++) {
            arr.push(i)
        }
        expect(arr.getCapacity()).toBe(8)

        // Pop liên tục để giảm xuống <= 1/4 dung lượng
        for (let i = 0; i < 7; i++) {
            arr.pop()
        }
        // Dung lượng tự co lại để tiết kiệm RAM
        expect(arr.getCapacity()).toBeLessThanOrEqual(4)

        arr.shrinkToFit()
        expect(arr.getCapacity()).toBe(2)
    })

    it('Hỗ trợ Iterable Protocol và vòng lặp for...of', () => {
        const arr = new DynamicArray<number>(2)
        arr.push(1)
        arr.push(2)
        arr.push(3)

        const collected: number[] = []
        for (const item of arr) {
            collected.push(item)
        }
        expect(collected).toEqual([1, 2, 3])
    })

    it('Bảo vệ an toàn khi truy cập vượt ngoài biên giới hạn (Boundary Exception)', () => {
        const arr = new DynamicArray<number>(2)
        arr.push(42)

        expect(() => arr.get(5)).toThrow('Index out of bounds!')
        expect(() => arr.get(-1)).toThrow('Index out of bounds!')
        expect(() => arr.set(5, 100)).toThrow('Index out of bounds!')
        expect(() => arr.remove(5)).toThrow('Index out of bounds!')
    })
})
