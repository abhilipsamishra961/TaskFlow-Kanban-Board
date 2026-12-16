export function searchTasks(columns, search) {
  return columns.map((column) => ({
    ...column,
    tasks: column.tasks.filter((task) =>
      task.title.toLowerCase().includes(search.toLowerCase())
    ),
  }));
}