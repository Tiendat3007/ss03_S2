# Nhật ký giao việc và kiểm chứng (S2)

## Trước khi giao

### 1. Câu hỏi người mới cần làm rõ trước khi giao (và câu trả lời đóng vai chị Linh)

1. **Hỏi:** Tỉ lệ hoàn thành theo người tính bằng số việc đã xong trên tổng số việc được giao cho người đó, làm tròn đến phần trăm nguyên gần nhất (`Math.round`) đúng không?
   **Chị Linh trả lời:** Đúng, làm tròn phần trăm nguyên (ví dụ `1/2` là `50%`, `0/1` là `0%`).
2. **Hỏi:** Nếu một thành viên trong `team` chưa có việc nào (`total === 0`) thì hiển thị `0/0 việc đã xong (0%)` hay bỏ qua?
   **Chị Linh trả lời:** Vẫn liệt kê đủ mọi thành viên trong `src/team.js`, hiển thị `0/0 việc đã xong (0%)` để nhìn ra ai đang rảnh.
3. **Hỏi:** Các việc chưa giao cho ai (`owner: null`) có thống kê riêng không và đặt ở đâu?
   **Chị Linh trả lời:** Có, gom thành một dòng `- Chưa giao: X/Y việc đã xong (Z%)` đặt ở cuối cùng giống bảng `Việc trễ theo người:`.
4. **Hỏi:** Danh sách thành viên sắp xếp theo thứ tự nào?
   **Chị Linh trả lời:** Sắp xếp theo tỉ lệ phần trăm hoàn thành giảm dần; nếu bằng nhau thì theo số việc đã xong giảm dần, rồi theo tên tiếng Việt tăng dần (`localeCompare('vi')`). Dòng `Chưa giao` luôn nằm cuối.
5. **Hỏi:** Chế độ xem tiến độ kích hoạt bằng lệnh nào để không ảnh hưởng báo cáo chung và báo cáo riêng đang dùng cho bảng tính?
   **Chị Linh trả lời:** Dùng cờ `--progress` ở tham số thứ hai: `node src/app.js 2026-12-11 --progress`. Báo cáo chung (`node src/app.js 2026-12-11`) và báo cáo riêng (`node src/app.js 2026-12-11 Nam`) giữ nguyên 100%, đặc biệt ba dòng bảng tính đọc (`Tổng số việc:`, `Đã xong:`, `Quá hạn:`) không được thay đổi.

### 2. Chia bước và bản lưu

- **Bản lưu trước khi giao:** Đã kiểm tra `ban_luu.txt` lưu kết quả gốc của `node src/app.js 2026-12-11` (commit gốc `73f5642`, được `.gitignore` bỏ qua).
- **Bước 1:** Chỉ sửa `src/report.js` để thêm hai hàm `progressByOwner(tasks)` và `progressReport(tasks, now)`, export trong `module.exports`. Kiểm chứng rồi commit trước khi sang bước 2.
- **Bước 2:** Chỉ sửa `src/app.js` để nối tùy chọn `--progress` vào CLI (`node src/app.js [ngày] [tên|--progress]`), giữ nguyên báo cáo chung và báo cáo riêng. Kiểm chứng rồi commit.

## Yêu cầu

Mục tiêu: Thêm báo cáo tiến độ hoàn thành công việc theo từng thành viên trong nhóm, chạy bằng lệnh `node src/app.js <ngày> --progress`, hiển thị tiêu đề `Tiến độ theo người đến <ngày>` và mỗi thành viên một dòng `- <tên>: <đã xong>/<tổng> việc đã xong (<phần trăm>%)`, cuối cùng là dòng `- Chưa giao: ...`.

Bối cảnh: Ứng dụng Todo (CommonJS, Node.js) gồm `src/tasks.js` (7 việc T1–T7), `src/team.js` (`An`, `Bình`, `Hà`, `Nam`), `src/filters.js`, `src/report.js` và `src/app.js`. Hiện mới có báo cáo chung (`weeklyReport`) và báo cáo riêng (`personalReport`); chị Linh cần xem nhanh tỉ lệ hoàn thành của từng người mà không làm hỏng định dạng báo cáo cũ.

Ràng buộc:
- Bước 1 chỉ sửa `src/report.js`; Bước 2 chỉ sửa `src/app.js`. Không sửa `src/tasks.js`, `src/team.js`, `src/filters.js`, `package.json` hay bất kỳ tệp nào trong `test/`.
- Giữ nguyên toàn bộ báo cáo chung (khớp 100% với `ban_luu.txt`, giữ nguyên ba dòng bảng tính đọc: `Tổng số việc: 7`, `Đã xong: 1`, `Quá hạn: 4`) và giữ nguyên báo cáo riêng.
- Tuân thủ quy ước mã: CommonJS (`require`, `module.exports`), `const`/`let`, `===`, thụt lề 2 khoảng trắng, tên hàm và biến tiếng Anh, tệp lưu UTF-8.

Tiêu chí hoàn thành:
- `npm test` chạy đủ 4/4 test cũ, 0 fail.
- `node src/app.js 2026-12-11 | diff ban_luu.txt -` không có bất kỳ khác biệt nào (mã thoát 0).
- `node src/app.js 2026-12-11 Nam` in đúng báo cáo riêng như trước.
- `node src/app.js 2026-12-11 --progress` in đúng tiêu đề `Tiến độ theo người đến 11/12/2026`, `Hà: 1/2 việc đã xong (50%)` đứng đầu, tiếp theo `An`, `Bình`, `Nam` (`0%`), và cuối cùng `- Chưa giao: 0/1 việc đã xong (0%)`.

## Bước 1

**Lời báo của agent (lượt gửi 1):** Đã thêm `progressByOwner(tasks)` và `progressReport(tasks, now)` vào `src/report.js`, export cả hai hàm trong `module.exports`, không chỉnh sửa các hàm báo cáo cũ hay tệp khác.

| Nguồn | Lệnh | Kết quả thật | Quyết định |
|---|---|---|---|
| Test | `npm test` | `# tests 4`, `# pass 4`, `# fail 0` | Đạt |
| Diff | `git diff --stat` | Chỉ sửa `src/report.js` (`22 insertions(+), 1 deletion(-)`), không chạm `test/` hay tệp khác | Đạt |
| Chạy ứng dụng (hàm mới) | `node -e "const { tasks } = require('./src/tasks'); const { progressReport } = require('./src/report'); console.log(progressReport(tasks, new Date(2026, 11, 11, 17, 0)));"` | In đúng: `Tiến độ theo người đến 11/12/2026`, `- Hà: 1/2 việc đã xong (50%)`, `- An: 0/1 việc đã xong (0%)`, `- Bình: 0/1 việc đã xong (0%)`, `- Nam: 0/2 việc đã xong (0%)`, `- Chưa giao: 0/1 việc đã xong (0%)` | Đạt |
| Chạy ứng dụng (lệnh cũ so bản lưu) | `node src/app.js 2026-12-11 \| diff ban_luu.txt -` | Không có khác biệt (mã thoát 0), giữ nguyên toàn bộ 12 dòng cũ | Đạt |

**Quyết định Bước 1:** Duyệt và commit (`22592e9 Buoc 1: them progressByOwner va progressReport trong src/report.js`).

## Bước 2

**Lời báo của agent (lượt gửi 2):** Đã cập nhật `src/app.js` để nhận cờ `--progress` ở tham số thứ hai và gọi `progressReport(tasks, now)`, giữ nguyên nhánh gọi `personalReport` và `weeklyReport` cho các lệnh cũ.

| Nguồn | Lệnh | Kết quả thật | Quyết định |
|---|---|---|---|
| Test | `npm test` | `# tests 4`, `# pass 4`, `# fail 0` | Đạt |
| Diff | `git diff --stat` | Chỉ sửa `src/app.js` (`8 insertions(+), 4 deletions(-)`), không chạm tệp khác | Đạt |
| Chạy ứng dụng (lệnh mới) | `node src/app.js 2026-12-11 --progress` | In đúng `Tiến độ theo người đến 11/12/2026` và 5 dòng thống kê theo thứ tự `Hà`, `An`, `Bình`, `Nam`, `Chưa giao` | Đạt |
| Chạy ứng dụng (lệnh cũ - báo cáo chung) | `node src/app.js 2026-12-11 \| diff ban_luu.txt -` | Không có khác biệt (`DIFF_EXIT=0`), ba dòng bảng tính đọc (`Tổng số việc: 7`, `Đã xong: 1`, `Quá hạn: 4`) giữ nguyên | Đạt |
| Chạy ứng dụng (lệnh cũ - báo cáo riêng) | `node src/app.js 2026-12-11 Nam` | In đúng `Báo cáo tuần của Nam đến 11/12/2026`, `Quá hạn: 2`, 2 việc quá hạn của Nam và mục `Sắp đến hạn (thứ Bảy – thứ Hai):` | Đạt |

**Quyết định Bước 2:** Duyệt và commit (`83f1728 Buoc 2: noi tuy chon --progress trong src/app.js`).

## Sau khi duyệt

- **Phạm vi thay đổi:** Toàn bộ phần mã chỉ thay đổi đúng 2 tệp trong phạm vi (`src/report.js` ở Bước 1 và `src/app.js` ở Bước 2); không sửa bất kỳ tệp test cũ nào (`test/filters.test.js`, `test/report.test.js`).
- **Tương thích ngược:** Báo cáo chung khớp hoàn toàn với `ban_luu.txt` (`diff` mã thoát 0), ba dòng bảng tính đọc giữ nguyên, báo cáo riêng hoạt động như cũ, `npm test` đạt 4/4.
- **Lịch sử Git:** Đã chia commit rõ ràng theo từng bước (`73f5642` → `22592e9` → `83f1728` → commit `nhat_ky.md`), `git status` sạch.

Số lượt gửi agent: 2 lượt.
