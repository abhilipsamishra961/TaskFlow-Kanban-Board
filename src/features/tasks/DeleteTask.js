export function deleteTask(columns, taskId) {
  return columns.map((column) => ({
    ...column,
    tasks: column.tasks.filter(
      (task) => task.id !== taskId
    ),
  }));
}