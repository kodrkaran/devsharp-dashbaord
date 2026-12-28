import { useMemo, useState } from "react";
import {
  addDays,
  addMonths,
  addWeeks,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  startOfMonth,
  startOfWeek,
  subDays,
  subMonths,
  subWeeks,
} from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Task } from "../../types/task";
import { getTaskDate } from "../../lib/taskDates";
import StatusBadge from "../ui/StatusBadge";

type CalendarMode = "Month" | "Week" | "Day";

export default function TaskCalendar({
  tasks,
  onTaskOpen,
}: {
  tasks: Task[];
  onTaskOpen: (task: Task) => void;
}) {
  const [mode, setMode] = useState<CalendarMode>("Month");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const visibleDays = useMemo(() => {
    if (mode === "Day") return [selectedDate];
    if (mode === "Week") {
      const start = startOfWeek(selectedDate, { weekStartsOn: 1 });
      return Array.from({ length: 7 }, (_, index) => addDays(start, index));
    }

    const start = startOfWeek(startOfMonth(selectedDate), { weekStartsOn: 1 });
    const end = endOfWeek(endOfMonth(selectedDate), { weekStartsOn: 1 });
    const days: Date[] = [];
    for (let date = start; date <= end; date = addDays(date, 1)) days.push(date);
    return days;
  }, [mode, selectedDate]);

  const changeDate = (direction: -1 | 1) => {
    if (mode === "Month") {
      setSelectedDate((date) => direction < 0 ? subMonths(date, 1) : addMonths(date, 1));
    } else if (mode === "Week") {
      setSelectedDate((date) => direction < 0 ? subWeeks(date, 1) : addWeeks(date, 1));
    } else {
      setSelectedDate((date) => direction < 0 ? subDays(date, 1) : addDays(date, 1));
    }
  };

  const tasksForDate = (date: Date) =>
    tasks.filter((task) => {
      const taskDate = getTaskDate(task);
      return taskDate ? isSameDay(taskDate, date) : false;
    });

  const heading = mode === "Day"
    ? format(selectedDate, "EEEE, MMMM d, yyyy")
    : mode === "Week"
      ? `${format(visibleDays[0], "MMM d")} – ${format(visibleDays[6], "MMM d, yyyy")}`
      : format(selectedDate, "MMMM yyyy");

  return (
    <article className={`card task-calendar-card ${mode.toLowerCase()}-view`}>
      <header className="task-calendar-toolbar">
        <div className="calendar-date-controls">
          <div className="calendar-arrow-group">
            <button type="button" className="calendar-arrow" onClick={() => changeDate(-1)} aria-label="Previous period"><ChevronLeft size={17} /></button>
            <button type="button" className="calendar-arrow" onClick={() => changeDate(1)} aria-label="Next period"><ChevronRight size={17} /></button>
          </div>
          <h2>{heading}</h2>
          <button type="button" className="button secondary today-button" onClick={() => setSelectedDate(new Date())}>Today</button>
        </div>
        <div className="segmented calendar-mode-switch" role="tablist" aria-label="Calendar view">
          {(["Month", "Week", "Day"] as const).map((item) => (
            <button type="button" role="tab" aria-selected={mode === item} className={mode === item ? "active" : ""} key={item} onClick={() => setMode(item)}>{item}</button>
          ))}
        </div>
      </header>
      {mode === "Month" && (
        <div className="calendar-grid calendar-week">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => <span key={day}>{day}</span>)}
        </div>
      )}
      <div role="grid" className={`task-calendar-grid ${mode === "Month" ? "month-grid" : ""} ${mode === "Week" ? "week-grid" : ""}`}>
        {visibleDays.map((date) => {
          const dateTasks = tasksForDate(date);
          const currentMonth = isSameMonth(date, selectedDate);
          return (
            <div
              role="gridcell"
              aria-selected={isSameDay(date, selectedDate)}
              key={date.toISOString()}
              className={`task-calendar-day ${!currentMonth && mode === "Month" ? "outside" : ""} ${isSameDay(date, selectedDate) ? "selected" : ""}`}
            >
              <button type="button" className="task-calendar-day-number" onClick={() => setSelectedDate(date)} aria-label={format(date, "EEEE, MMMM d")}>{format(date, mode === "Day" ? "EEEE, MMMM d" : "d")}</button>
              <div className="task-calendar-events">
                {dateTasks.length ? dateTasks.map((task) => (
                  <button
                    type="button"
                    className="calendar-task-event"
                    key={task.id}
                    onClick={(event) => {
                      event.stopPropagation();
                      onTaskOpen(task);
                    }}
                  >
                    {task.name}
                  </button>
                )) : mode === "Day" ? <span className="calendar-no-events">No tasks due</span> : null}
              </div>
            </div>
          );
        })}
      </div>
      {mode !== "Month" && (
        <div className="calendar-agenda">
          <h3>Tasks on {format(selectedDate, "MMMM d")}</h3>
          {tasksForDate(selectedDate).length ? tasksForDate(selectedDate).map((task) => (
            <button className="calendar-agenda-row" type="button" key={task.id} onClick={() => onTaskOpen(task)}>
              <span className="calendar-event-dot" />
              <span className="calendar-agenda-title">{task.name}<small>{task.project ?? "Workspace project"} · {task.member}</small></span>
              <StatusBadge status={task.status} />
            </button>
          )) : <p className="calendar-empty">No tasks due on this date.</p>}
        </div>
      )}
    </article>
  );
}
