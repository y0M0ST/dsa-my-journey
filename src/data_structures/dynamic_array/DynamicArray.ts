/**
 * Building a Production-Grade Dynamic Array (Mảng Động Chuẩn Công Nghiệp)
 * Demonstrating: Amortized O(1), Resizing (Doubling / Shrinking), and Iterable Protocol.
 *
 * Bản chất phân tích chi phí khấu hao (Amortized Analysis):
 *   - Khi nhân đôi kích thước (capacity *= 2), việc sao chép mảng tốn O(N).
 *   - Tuy nhiên, sau N lần push, ta chỉ cần nhân đôi 1 lần.
 *   - Tổng chi phí cho N lần push: N (ghi) + 1 + 2 + 4 + ... + N (sao chép) < 3N.
 *   - Chi phí trung bình khấu hao cho mỗi thao tác push: 3N / N = O(1) Amortized!
 */
export class DynamicArray<T = number> implements Iterable<T> {
    private capacity: number
    private length: number
    private arr: (T | undefined)[]

    constructor(capacity: number = 2) {
        if (capacity < 1) capacity = 1
        this.capacity = capacity
        this.length = 0
        this.arr = new Array<T | undefined>(capacity).fill(undefined)
    }

    /**
     * Lấy phần tử tại vị trí index - Tốc độ ánh sáng O(1).
     */
    get(i: number): T | undefined {
        if (i < 0 || i >= this.length) throw new Error('Index out of bounds!')
        return this.arr[i]
    }

    /**
     * Ghi đè phần tử tại vị trí index - Tốc độ O(1).
     */
    set(i: number, val: T): void {
        if (i < 0 || i >= this.length) throw new Error('Index out of bounds!')
        this.arr[i] = val
    }

    /**
     * Thêm phần tử vào cuối mảng - Amortized O(1).
     */
    push(val: T): void {
        if (this.length === this.capacity) {
            this.resize(this.capacity * 2)
        }
        this.arr[this.length] = val
        this.length++
    }

    /**
     * Loại bỏ phần tử cuối cùng - O(1).
     */
    pop(): T | undefined {
        if (this.length === 0) return undefined
        this.length--
        const val = this.arr[this.length]
        this.arr[this.length] = undefined

        // Tự động thu gọn (Shrink) khi số lượng phần tử <= 1/4 dung lượng để chống lãng phí RAM
        if (this.length > 0 && this.length <= Math.floor(this.capacity / 4)) {
            this.resize(Math.max(2, Math.floor(this.capacity / 2)))
        }

        return val
    }

    /**
     * Chèn phần tử vào vị trí bất kỳ - O(N) do phải dời các phần tử phía sau.
     */
    insert(index: number, val: T): void {
        if (index < 0 || index > this.length) throw new Error('Index out of bounds!')
        if (this.length === this.capacity) {
            this.resize(this.capacity * 2)
        }

        for (let i = this.length; i > index; i--) {
            this.arr[i] = this.arr[i - 1]
        }

        this.arr[index] = val
        this.length++
    }

    /**
     * Xóa phần tử tại vị trí bất kỳ - O(N) do phải dồn mảng về bên trái.
     */
    remove(index: number): T | undefined {
        if (index < 0 || index >= this.length) throw new Error('Index out of bounds!')
        const removed = this.arr[index]

        for (let i = index; i < this.length - 1; i++) {
            this.arr[i] = this.arr[i + 1]
        }

        this.length--
        this.arr[this.length] = undefined

        if (this.length > 0 && this.length <= Math.floor(this.capacity / 4)) {
            this.resize(Math.max(2, Math.floor(this.capacity / 2)))
        }

        return removed
    }

    /**
     * Thu hẹp sức chứa về đúng số lượng phần tử thực tế (Zero Wasted Space).
     */
    shrinkToFit(): void {
        if (this.capacity > this.length) {
            this.resize(Math.max(2, this.length))
        }
    }

    /**
     * Chuyển đổi thành mảng thuần JavaScript.
     */
    toArray(): T[] {
        const res: T[] = []
        for (let i = 0; i < this.length; i++) {
            res.push(this.arr[i] as T)
        }
        return res
    }

    size(): number {
        return this.length
    }

    getCapacity(): number {
        return this.capacity
    }

    isEmpty(): boolean {
        return this.length === 0
    }

    /**
     * Hỗ trợ duyệt bằng vòng lặp `for...of` (JavaScript Iterable Protocol).
     */
    *[Symbol.iterator](): Iterator<T> {
        for (let i = 0; i < this.length; i++) {
            yield this.arr[i] as T
        }
    }

    private resize(newCapacity: number): void {
        this.capacity = newCapacity
        const newArr = new Array<T | undefined>(this.capacity).fill(undefined)
        for (let i = 0; i < this.length; i++) {
            newArr[i] = this.arr[i]
        }
        this.arr = newArr
    }
}
