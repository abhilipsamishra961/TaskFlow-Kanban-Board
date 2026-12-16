import {
  ListTodo,
  Clock,
  CheckCircle2,
  CircleDot,
  TrendingUp,
} from "lucide-react";

export function getStatistics(columns) {
  const allTasks = columns.flatMap(
    (column) => column.tasks
  );

  const totalTasks = allTasks.length;

  const inProgress = columns.find(
    (column) => column.title === "In Progress"
  )?.tasks.length || 0;

  const completed = columns.find(
    (column) => column.title === "Done"
  )?.tasks.length || 0;
  const pending = totalTasks - inProgress - completed;

  const productivity = totalTasks
    ? Math.round((completed / totalTasks) * 100)
    : 0;

  return [
    {
      title: "Total Tasks",
      value: totalTasks.toString().padStart(2, "0"),
      icon: ListTodo,
      color: "text-purple-600",
      bg: "bg-purple-50",
      border: "border-purple-300",
    },
    {
      title: "In Progress",
      value: inProgress.toString().padStart(2, "0"),
      icon: Clock,
      color: "text-amber-600",
      bg: "bg-amber-50",
      border: "border-amber-300",
    },
    {
      title: "Completed",
      value: completed.toString().padStart(2, "0"),
      icon: CheckCircle2,
      color: "text-green-600",
      bg: "bg-green-50",
      border: "border-green-300",
    },
    {
      title: "Pending",
      value: pending.toString().padStart(2, "0"),
      icon: CircleDot,
      color: "text-sky-700",
      bg: "bg-sky-50",
      border: "border-sky-300",
    },
    {
      title: "Productivity",
      value: `${productivity}%`,
      icon: TrendingUp,
      color: "text-blue-600",
      bg: "bg-blue-50",
      border: "border-blue-300",
    },
  ];
}