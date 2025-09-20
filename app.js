function filterAndFormatDates(arr) {
  const result = [];

  for (const str of arr) {
    // Разделяем строку по '-' или '/'
    const parts = str.split(/[-\/]/);
    if (parts.length !== 3) continue; // Пропускаем, если не 3 части

    const [first, second, year] = parts;
    const y = parseInt(year);
    let date;
    let expectedMonth, expectedDay;

    if (str.includes("-")) {
      // Формат DD-MM-YYYY
      const day = parseInt(first);
      const month = parseInt(second) - 1; // Месяцы в JS от 0
      date = new Date(y, month, day);
      expectedMonth = parseInt(second); // Ожидаемый месяц
      expectedDay = parseInt(first); // Ожидаемый день
    } else if (str.includes("/")) {
      // Формат MM/DD/YYYY
      const month = parseInt(first) - 1; // Месяцы в JS от 0
      const day = parseInt(second);
      date = new Date(y, month, day);
      expectedMonth = parseInt(first); // Ожидаемый месяц
      expectedDay = parseInt(second); // Ожидаемый день
    }

    if (
      date &&
      !isNaN(date) &&
      date.getFullYear() === y &&
      date.getMonth() + 1 === expectedMonth &&
      date.getDate() === expectedDay
    ) {
      // Форматируем в DD-MM-YYYY
      const formatted = `${date.getDate().toString().padStart(2, "0")}-${(
        date.getMonth() + 1
      )
        .toString()
        .padStart(2, "0")}-${date.getFullYear()}`;
      result.push(formatted);
    }
  }

  return result;
}

const input = ["10-02-2022", "тест", "11/12/2023", "00/13/2022", "41/12/2023"];
const output = filterAndFormatDates(input);
console.log(output);
