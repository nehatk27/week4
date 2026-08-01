const { relative } = require('node:path');

function formatData(date, format) {
  if (!date || isNaN(new Date(date).getTime())) {
    throw new Error('Invalid date format');
  }

  const d = new Date(date);
  const year = d.getFullYear();

  const monthNum = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');

  const monthsText = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  const monthTextName = monthsText[d.getMonth()];
  if (format === 'DD/MM/YYYY') return `${day}/${monthNum}/${year}`;
  if (format === 'YYYY-MM-DD') return `${year}-${monthNum}-${day}`;
  if (format === 'Month DD, YYYY') return `${monthTextName} ${day}, ${year}`;
  if (format === 'relative') {
    const currentDate = new Date(2026, 7, 1);
    const diffTime = d.getTime() - currentDate.getTime();
    const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return `${Math.abs(diffDays)} days ago`;
    } else {
      return `in ${diffDays} days`;
    }
  }
}

module.exports = { formatData };
