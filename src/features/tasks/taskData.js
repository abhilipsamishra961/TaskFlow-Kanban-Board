export const initialColumns = [
  {
    title: "To Do",
    color: "bg-blue-500",
    tasks: [
      {
        id: 1,
        title: "Design Login Page",
        description: "Create a modern login page UI",
        priority: "High",
        date: "2026-12-12",
        tag: "Design",
        assignee: "admin",
      },
      {
        id: 2,
        title: "Create Dashboard",
        description: "Build the main dashboard layout",
        priority: "Medium",
        date: "2026-12-14",
        tag: "Frontend",
        assignee: "member-sample-1",
      },
    ],
  },
  {
    title: "In Progress",
    color: "bg-yellow-500",
    tasks: [
      {
        id: 3,
        title: "Navbar Development",
        description: "Develop responsive navigation",
        priority: "High",
        date: "2026-12-11",
        tag: "Frontend",
        assignee: "member-sample-2",
      },
      {
        id: 4,
        title: "API Integration",
        description: "Connect frontend with backend API",
        priority: "Low",
        date: "2026-12-15",
        tag: "Backend",
        assignee: "member-sample-3",
      },
    ],
  },
  {
    title: "Review",
    color: "bg-purple-500",
    tasks: [
      {
        id: 5,
        title: "Profile Page",
        description: "Review the profile page design",
        priority: "Medium",
        date: "2026-12-13",
        tag: "Design",
        assignee: "member-sample-4",
      },
    ],
  },
  {
    title: "Done",
    color: "bg-green-500",
    tasks: [
      {
        id: 6,
        title: "Project Setup",
        description: "Initialize React project",
        priority: "Low",
        date: "2026-12-08",
        tag: "Setup",
        assignee: "member-sample-5",
      },
      {
        id: 7,
        title: "Create Header",
        description: "Complete header component",
        priority: "Medium",
        date: "2026-12-09",
        tag: "Frontend",
        assignee: "admin",
      },
    ],
  },
];

export const initialFormData = {
  title: "",
  description: "",
  priority: "Medium",
  date: "",
  tag: "Frontend",
  assignee: "admin",
};