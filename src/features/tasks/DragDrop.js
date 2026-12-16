export function moveTask(columns, taskId, sourceColumn, targetColumn) {
  let movedTask = null;

  const updatedColumns = columns.map((column) => {
    if (column.title === sourceColumn) {
      const task = column.tasks.find(
        (task) => task.id === taskId
      );

      movedTask = task;

      return {
        ...column,
        tasks: column.tasks.filter(
          (task) => task.id !== taskId
        ),
      };
    }

    return column;
  });

  if (!movedTask || sourceColumn === targetColumn) {
    return columns;
  }

  return updatedColumns.map((column) => {
    if (column.title === targetColumn) {
      return {
        ...column,
        tasks: [...column.tasks, movedTask],
      };
    }

    return column;
  });
}