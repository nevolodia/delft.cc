import type { Course, Period, Year } from '../../curriculum';

type ScheduleCell = {
  quarter: number;
  colSpan: number;
  course?: Course;
  label?: string;
  info?: string;
  variant?: boolean;
  fullHeight?: boolean;
};

export function buildScheduleRows({ periods, sharedPeriods = [], sharedChoice }: Year) {
  const rows: ScheduleCell[][] = [];

  function addCell(row: number, cell: ScheduleCell) {
    (rows[row] ??= []).push(cell);
  }

  function addCourses(coursePeriods: Period[], firstRow: number) {
    for (const { quarters, courses = [], choices, fullHeight } of coursePeriods) {
      const spansRows = fullHeight && firstRow === 0 && courses.length === 1 && !choices?.length;
      courses.forEach((course, index) => {
        addCell(firstRow + index, { quarter: quarters[0], colSpan: quarters.length, course, fullHeight: spansRows });
      });
    }
  }

  addCourses(periods, 0);
  addCourses(sharedPeriods, rows.length);
  const afterCourses = rows.length;

  for (const { quarters, courses, choices, choiceLabel, choiceInfo } of periods) {
    if (!choices?.length) continue;

    const quarter = quarters[0];
    const hasSharedCourses = sharedPeriods.some((period) => period.quarters.some((quarter) => quarters.includes(quarter)));
    const headerRow = courses?.length || hasSharedCourses ? afterCourses : 0;
    const label = choiceLabel ?? sharedChoice?.label ?? 'Electives';
    // Keep a standalone heading next to its first choice when a course is across the row.
    const shareHeadingCell = headerRow === 0 && quarters.length === 1 && label !== sharedChoice?.label;
    const previous = rows[headerRow]?.at(-1);

    if (label === sharedChoice?.label && previous?.label === label && previous.quarter + previous.colSpan === quarter) {
      previous.colSpan += quarters.length;
    } else {
      const info = choiceInfo ?? (label === sharedChoice?.label ? sharedChoice.info : undefined);
      addCell(headerRow, {
        quarter,
        colSpan: quarters.length,
        label,
        info,
        variant: label === sharedChoice?.label,
        course: shareHeadingCell ? choices[0] : undefined,
      });
    }

    choices.slice(shareHeadingCell ? 1 : 0).forEach((course, index) => {
      const row = headerRow + 1 + Math.floor(index / quarters.length);
      addCell(row, { quarter: quarters[index % quarters.length], colSpan: 1, course });
    });
  }

  const fullHeightCells = rows[0]?.filter(({ fullHeight }) => fullHeight) ?? [];

  return rows.map((cells, row) => {
    const occupiedCells = row === 0 ? cells : [...cells, ...fullHeightCells];

    return [1, 2, 3, 4].flatMap((quarter) => {
      const cell = cells.find((entry) => entry.quarter === quarter);
      if (cell) return [cell];

      const covered = occupiedCells.some((entry) => quarter >= entry.quarter && quarter < entry.quarter + entry.colSpan);
      return covered ? [] : [{ quarter, colSpan: 1 }];
    });
  });
}
