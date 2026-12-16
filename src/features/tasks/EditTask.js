export function editTask(columns, updatedTask) {
  return columns.map((column) => ({
    ...column,
    tasks: column.tasks.map((task) =>
      task.id === updatedTask.id
        ? updatedTask
        : task
    ),
  }));
}