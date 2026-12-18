const { tasks } = require('./tasks');
const { weeklyReport, personalReport, progressReport } = require('./report');

// node src/app.js [ngày] [tên|--progress]: không có tham số thứ hai thì in báo cáo chung của nhóm.
const [date, target] = process.argv.slice(2);
const now = date ? new Date(date + 'T17:00:00') : new Date();
if (target === '--progress') {
  console.log(progressReport(tasks, now));
} else {
  console.log(target ? personalReport(tasks, now, target) : weeklyReport(tasks, now));
}
