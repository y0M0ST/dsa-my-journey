import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

// Do đang xài ES Modules (Type: module), cần setup __dirname giả lập
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Lấy argument từ terminal
const firstArg = process.argv[2]?.trim()
const secondArg = process.argv[3]?.trim()

// Hiển thị hướng dẫn khi truyền cờ trợ giúp
if (firstArg === '--help' || firstArg === '-h') {
    console.log('📖 Hướng dẫn sử dụng: npm run gen <pattern_folder> <problem_name>')
    console.log('💡 Ví dụ: npm run gen Two_Pointers 167-two-sum')
    process.exit(0)
}

const patternName = firstArg
const problemName = secondArg

if (!patternName || !problemName) {
    console.error(
        '❌ Nhập thiếu rồi bồ ơi! Cú pháp chuẩn: npm run gen <pattern_folder> <problem_name>'
    )
    console.error('💡 Ví dụ: npm run gen Two_Pointers 167-two-sum')
    process.exit(1)
}

// Định nghĩa đường dẫn
const targetDir = path.join(__dirname, '..', 'patterns', patternName)
const codeFilePath = path.join(targetDir, `${problemName}.ts`)
const testFilePath = path.join(targetDir, `${problemName}.test.ts`)

// Tạo folder pattern nếu chưa có
if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true })
    console.log(`📁 Đã tạo folder Pattern mới: ${patternName}`)
}

// Chuyển tên file thành tên hàm (Ví dụ: 167-two-sum -> twoSum)
const camelCaseName = problemName
    .replace(/^[0-9]+-/, '') // Cắt số ID ở đầu
    .replace(/-([a-z0-9])/g, (g) => g[1].toUpperCase()) // Chuyển kebab-case sang camelCase
    .replace(/^[A-Z]/, (c) => c.toLowerCase())

// Nội dung file code (.ts)
const codeContent = `/**
 * Problem: ${problemName}
 * Pattern: ${patternName}
 * Time Complexity: O(?)
 * Space Complexity: O(?)
 */
export function ${camelCaseName}(/* inputs */): any {
  // TODO: Cài đặt thuật toán ở đây
  return null;
}
`

// Nội dung file test (.test.ts) xài Table-Driven Tests
const testContent = `import { describe, it, expect } from 'vitest';
import { ${camelCaseName} } from './${problemName}.js';

describe('Pattern: ${patternName} -> ${problemName}', () => {
  const testCases = [
    { input: [], expected: null },
    // TODO: Nhét thêm edge cases (mảng rỗng, số âm...) vào đây
  ];

  it.each(testCases)(
    'với input $input thì kết quả phải là $expected',
    ({ input, expected }) => {
      expect(${camelCaseName}(input)).toEqual(expected);
    }
  );
});
`

// Đẻ file code
if (!fs.existsSync(codeFilePath)) {
    fs.writeFileSync(codeFilePath, codeContent)
    console.log(`✅ Đã tạo file code: ${codeFilePath}`)
} else {
    console.log(`⚠️ File code đã tồn tại, tui bỏ qua để không xóa code cũ nha!`)
}

// Đẻ file test
if (!fs.existsSync(testFilePath)) {
    fs.writeFileSync(testFilePath, testContent)
    console.log(`✅ Đã tạo file test: ${testFilePath}`)
} else {
    console.log(`⚠️ File test đã tồn tại, tui bỏ qua nha!`)
}

console.log('🎉 Xong xuôi! Bồ vào múa phím đi!')
