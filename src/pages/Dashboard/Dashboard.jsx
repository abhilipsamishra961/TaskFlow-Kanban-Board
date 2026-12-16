
import { useEffect, useState } from "react";
import { Plus } from "lucide-react";

import Navbar from "../../components/Navbar";
import StatCard from "../../components/StatCard";
import TaskCard from "../../components/TaskCard";
import TaskColumn from "../../components/TaskColumn";
import TaskModal from "../../components/TaskModal";
import SettingsPage from "../Settings/Settings";
import TeamMembersPage from "../TeamMembers/TeamMembers";
import UpgradePlans from "../Upgrade/UpgradePlans";

import {
  initialColumns,
  initialFormData,
} from "../../features/tasks/taskData";

import {
  addTask,
  editTask,
  deleteTask,
  moveTask,
  searchTasks,
} from "../../features/tasks/taskFunctions";

import { getStatistics } from "../../features/statistics/statistics";
import {
  readSettings,
  settingsChangedEvent,
} from "../../features/settings/settingsStorage";

function getLocalDateString() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${today.getFullYear()}-${month}-${day}`;
}

function Dashboard({
  onMenuClick,
  activeView = "dashboard",
  teamMembers = [],
  setTeamMembers,
  onDeleteMember,
  currentUserId = "admin",
  onCurrentUserChange,
}) {
  const isAdmin = currentUserId === "admin";
  const currentMember = teamMembers.find((member) => member.id === currentUserId);
  const currentUserName = isAdmin ? "Admin" : currentMember?.name ?? "Team Member";
  const getAssigneeName = (assignee) => {
    if (!assignee) {
      return "Unassigned";
    }

    if (assignee === "admin" || assignee === "Admin") {
      return "Admin";
    }

    return teamMembers.find((member) => member.id === assignee)?.name ?? "Unknown member";
  };
  const [columns, setColumns] = useState(initialColumns);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [activeTaskId, setActiveTaskId] = useState(null);
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [formData, setFormData] = useState(initialFormData);
  const [activityNotifications, setActivityNotifications] = useState([]);
  const [readNotificationIds, setReadNotificationIds] = useState([]);
  const [notificationPreferences, setNotificationPreferences] = useState(
    () => readSettings().notifications
  );

  useEffect(() => {
    const syncSavedSettings = () => {
      const savedSettings = readSettings();
      setNotificationPreferences(savedSettings.notifications);
      document.documentElement.dataset.taskflowTheme = savedSettings.appearance.theme;
      document.documentElement.style.setProperty(
        "--taskflow-accent",
        savedSettings.appearance.accent
      );
      document.documentElement.style.setProperty(
        "--taskflow-sidebar",
        savedSettings.appearance.accent
      );
    };
    syncSavedSettings();
    window.addEventListener(settingsChangedEvent, syncSavedSettings);
    return () =>
      window.removeEventListener(settingsChangedEvent, syncSavedSettings);
  }, []);

  const addNotification = (title, message, category = "alerts") => {
    setActivityNotifications((previous) => [
      {
        id: `activity-${Date.now()}-${Math.random()}`,
        title,
        message,
        category,
      },
      ...previous,
    ].slice(0, 20));
  };

  // FORM INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ADD AND EDIT TASK
  const handleAddTask = (e) => {
    e.preventDefault();
    const savedTask = {
      ...formData,
      id: editingTask ? editingTask.id : Date.now(),
    };

    if (editingTask) {
      setColumns((prev) => editTask(prev, savedTask));
      addNotification("Task updated", `${savedTask.title} was updated.`, "taskUpdates");
    } else {
      setColumns((prev) => addTask(prev, savedTask));
      addNotification("Task created", `${savedTask.title} was added.`, "taskUpdates");
    }

    setShowForm(false);
    setEditingTask(null);
    setFormData(initialFormData);
  };

  // OPEN EDIT FORM
  const handleOpenEditTask = (task) => {
    setEditingTask(task);

    setFormData({
      title: task.title,
      description: task.description,
      priority: task.priority,
      date: task.date,
      tag: task.tag,
      assignee: task.assignee === "Admin" ? "admin" : task.assignee ?? "admin",
    });

    setShowForm(true);
    setActiveTaskId(null);
  };

  // DELETE TASK
  const handleDeleteTask = (taskId) => {
    const task = columns.flatMap((column) => column.tasks)
      .find((item) => item.id === taskId);
    setColumns((prev) => deleteTask(prev, taskId));
    setActiveTaskId(null);
    if (task) {
      addNotification("Task deleted", `${task.title} was removed.`, "taskUpdates");
    }
  };

  const handleStatusChange = (task, targetColumn) => {
    const sourceColumn = columns.find((column) =>
      column.tasks.some((item) => item.id === task.id)
    )?.title;

    if (!sourceColumn || sourceColumn === targetColumn) return;

    setColumns((prev) => moveTask(prev, task.id, sourceColumn, targetColumn));
    addNotification("Task status changed", `${task.title} moved to ${targetColumn}.`, "taskUpdates");
  };

  const handleAddMember = (member) => {
    setTeamMembers((prev) => [...prev, member]);
    addNotification("Team member added", `${member.name} joined the workspace.`);
  };

  const handleUpdateMember = (updatedMember) => {
    setTeamMembers((prev) =>
      prev.map((member) =>
        member.id === updatedMember.id ? updatedMember : member
      )
    );
    addNotification("Team member updated", `${updatedMember.name}'s profile was updated.`);
  };

  const handleRemoveMember = (memberId) => {
    setColumns((prev) =>
      prev.map((column) => ({
        ...column,
        tasks: column.tasks.map((task) =>
          task.assignee === memberId ? { ...task, assignee: "" } : task
        ),
      }))
    );
    onDeleteMember(memberId);
    const member = teamMembers.find((item) => item.id === memberId);
    if (member) {
      addNotification("Team member removed", `${member.name} was removed from the workspace.`);
    }
  };

  // DRAG TASK
  const handleDragStart = (e, task, columnTitle) => {
    e.dataTransfer.setData(
      "taskData",
      JSON.stringify({
        taskId: task.id,
        sourceColumn: columnTitle,
      })
    );
  };

  // DROP TASK
  const handleDrop = (e, targetColumn) => {
    const data = e.dataTransfer.getData("taskData");

    if (!data) return;

    const { taskId, sourceColumn } = JSON.parse(data);
    const task = columns
      .find((column) => column.title === sourceColumn)
      ?.tasks.find((item) => item.id === taskId);

    if (!task || sourceColumn === targetColumn) return;

    setColumns((prev) =>
      moveTask(prev, taskId, sourceColumn, targetColumn)
    );
    addNotification("Task status changed", `${task.title} moved to ${targetColumn}.`, "taskUpdates");
  };

  // SEARCH TASKS
  const searchedColumns = searchTasks(columns, search);
  const memberColumns = columns.map((column) => ({
    ...column,
    tasks: column.tasks.filter((task) => task.assignee === currentUserId),
  }));
  const filteredColumns = isAdmin
    ? searchedColumns
    : searchTasks(memberColumns, search);

  // STATISTICS
  const stats = getStatistics(isAdmin ? columns : memberColumns);
  const myTasks = searchedColumns.flatMap((column) =>
    column.tasks
      .filter((task) =>
        isAdmin
          ? task.assignee === "admin" ||
            task.assignee === "Admin" ||
            task.assignee === undefined ||
            task.assignee === null
          : task.assignee === currentUserId
      )
      .map((task) => ({ task, columnTitle: column.title }))
  );
  const memberTasks = columns.flatMap((column) =>
    column.tasks.map((task) => ({ ...task, status: column.title }))
  );
  const today = getLocalDateString();
  const reminderNotifications = (isAdmin ? columns : memberColumns).flatMap(
    (column) =>
      column.tasks
        .filter(
          (task) =>
            column.title !== "Done" &&
            task.date &&
            task.date <= today
        )
        .map((task) => {
          const isOverdue = task.date < today;

          return {
            id: `reminder-${isOverdue ? "overdue" : "today"}-${task.id}`,
            title: isOverdue ? "Overdue task" : "Due today",
            message: `${task.title} is ${isOverdue ? "overdue" : "due today"}.`,
            category: "reminders",
          };
        })
  );
  const notifications = [...activityNotifications, ...reminderNotifications].map(
    (notification) => ({
      ...notification,
      isRead: readNotificationIds.includes(notification.id),
    })
  ).filter((notification) => notificationPreferences[notification.category]);

  const handleMarkNotificationRead = (notificationId) => {
    setReadNotificationIds((previous) =>
      previous.includes(notificationId)
        ? previous
        : [...previous, notificationId]
    );
  };

  const handleMarkAllNotificationsRead = () => {
    setReadNotificationIds((previous) =>
      Array.from(new Set([...previous, ...notifications.map(({ id }) => id)]))
    );
  };

  return (
    <main
      id="dashboard-top"
      className="flex-1 min-w-0 overflow-x-clip bg-white text-gray-900"
    >

     {/* NAVBAR */}
<Navbar
  search={search}
  setSearch={setSearch}
  onMenuClick={onMenuClick}
  teamMembers={teamMembers}
  currentUserId={currentUserId}
  onCurrentUserChange={onCurrentUserChange}
  notifications={notifications}
  onMarkNotificationRead={handleMarkNotificationRead}
  onMarkAllNotificationsRead={handleMarkAllNotificationsRead}
/>
      <div className="p-4 sm:p-6 lg:p-8">

        {/* DASHBOARD HEADER */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">

          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#102A4C]">
              {activeView === "kanban"
                ? "Kanban Board"
                : activeView === "my-tasks"
                  ? "My Tasks"
                  : activeView === "team-members"
                    ? "Team Members"
                      : activeView === "settings"
                        ? "Settings"
                        : activeView === "upgrade"
                          ? "Upgrade Workspace"
                        : "Dashboard"}
            </h1>

            <p className="text-gray-500 text-sm sm:text-base mt-2">
              {activeView === "kanban"
                ? "Drag tasks between columns to update progress"
                : activeView === "my-tasks"
                  ? "Tasks assigned to you"
                  : activeView === "team-members"
                    ? "People in your workspace"
                      : activeView === "settings"
                        ? "Manage your TaskFlow preferences"
                        : activeView === "upgrade"
                          ? "Explore plans for your workspace"
                        : isAdmin
                          ? "Manage your projects and tasks"
                          : `Your tasks and progress, ${currentUserName}`}
            </p>
          </div>

          {/* ADD NEW TASK */}
          {isAdmin && activeView !== "settings" && activeView !== "team-members" && activeView !== "upgrade" && (
          <button
            type="button"
            onClick={() => {
              setEditingTask(null);
              setFormData(initialFormData);
              setShowForm(true);
            }}
            className="flex items-center justify-center gap-2 bg-[#356B9A] hover:bg-[#2D5A82] px-5 py-3 rounded-xl text-white text-sm font-semibold transition shadow-lg shadow-blue-900/20 w-full sm:w-auto shrink-0"
          >
            <Plus size={19} />
            Add New Task
          </button>
          )}

        </div>

        {/* STATISTICS CARDS */}
        {(activeView === "dashboard" || (!isAdmin && activeView === "my-tasks")) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4 lg:gap-5 mb-9">

            {stats.map((stat) => (
              <StatCard
                key={stat.title}
                stat={stat}
              />
            ))}

          </div>
        )}

        {activeView === "my-tasks" ? (
          <section id="my-tasks" className="scroll-mt-24">
            <div className="mb-5">
              <h2 className="text-xl sm:text-2xl font-bold text-[#102A4C]">
                Assigned to {currentUserName}
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                {myTasks.length} task{myTasks.length === 1 ? "" : "s"} assigned to you
              </p>
            </div>

            {myTasks.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-5">
                {myTasks.map(({ task, columnTitle }) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    columnTitle={columnTitle}
                    assigneeName={getAssigneeName(task.assignee)}
                    isSelected={selectedTaskId === task.id}
                    onSelect={() => setSelectedTaskId(task.id)}
                    activeTaskId={activeTaskId}
                    setActiveTaskId={setActiveTaskId}
                    canManage={isAdmin}
                    statusOptions={columns.map((column) => column.title)}
                    onStatusChange={handleStatusChange}
                    handleDragStart={handleDragStart}
                    handleOpenEditTask={handleOpenEditTask}
                    handleDeleteTask={handleDeleteTask}
                  />
                ))}
              </div>
            ) : (
              <p className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center text-slate-500">
                No tasks assigned to you yet. Assign a task to {currentUserName} to see it here.
              </p>
            )}
          </section>
        ) : activeView === "team-members" && isAdmin ? (
          <TeamMembersPage
            members={teamMembers}
            tasks={memberTasks}
            onAddMember={handleAddMember}
            onUpdateMember={handleUpdateMember}
            onDeleteMember={handleRemoveMember}
          />
        ) : activeView === "settings" ? (
          <SettingsPage />
        ) : activeView === "upgrade" ? (
          <UpgradePlans />
        ) : (
          <section id="kanban-board" className="scroll-mt-24">
            <div className="mb-5">
              <h2 className="text-xl sm:text-2xl font-bold text-[#102A4C]">
                Project Overview
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                Track and manage your tasks
              </p>
            </div>

            {/* KANBAN COLUMNS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5">
              {filteredColumns.map((column) => (
                <TaskColumn
                  key={column.title}
                  column={column}
                  getAssigneeName={getAssigneeName}
                  activeTaskId={activeTaskId}
                  selectedTaskId={selectedTaskId}
                  setSelectedTaskId={setSelectedTaskId}
                  setActiveTaskId={setActiveTaskId}
                  canManage={isAdmin}
                  statusOptions={columns.map((column) => column.title)}
                  onStatusChange={handleStatusChange}
                  handleDragStart={handleDragStart}
                  handleDrop={handleDrop}
                  handleOpenEditTask={handleOpenEditTask}
                  handleDeleteTask={handleDeleteTask}
                />
              ))}
            </div>
          </section>
        )}

      </div>

      {/* ADD / EDIT TASK MODAL */}
      <TaskModal
        showForm={showForm}
        editingTask={editingTask}
        formData={formData}
        handleChange={handleChange}
        handleAddTask={handleAddTask}
        setShowForm={setShowForm}
        teamMembers={teamMembers}
      />

    </main>
  );
}

export default Dashboard;
