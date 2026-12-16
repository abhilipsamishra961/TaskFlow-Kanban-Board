export function addTask(columns, newTask) {
  return columns.map((column) => {
    if (column.title === "To Do") {
      return {
        ...column,
        tasks: [
          ...column.tasks,
          newTask,
        ],
      };
    }

    return column;
  });
}