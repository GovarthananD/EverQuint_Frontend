import React, { useState, useMemo } from "react";
import { DragDropContext } from "@hello-pangea/dnd";
import TaskColumn from "./taskColumn";
import TaskCard from "./taskCard";
import TaskForm from "./taskForm";
import useTasks from "./useTasks";
import { useToast } from "../../components/UI/toastProvider";
import useQueryParams from "../../hooks/useQueryParams";

export default function TaskBoard() {
  const { tasks, addTask, updateTask, moveTask, migrationMessage, storageError } = useTasks();
  const toast = useToast();
  const [openForm, setOpenForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [query, setQuery] = useQueryParams();

  // filters from query
  const [filters, _setFilters] = useState(query || { status: null, priority: "", q: "", sortBy: "updatedAt" });
  // ensure URL sync
  function setFilters(next) {
    _setFilters(next);
  }

  // derived visible list
  const visible = useMemo(() => {
    let list = tasks.slice();
    if (filters.status && filters.status.length) list = list.filter(t => filters.status.includes(t.status));
    if (filters.priority) list = list.filter(t => t.priority === filters.priority);
    if (filters.q) {
      const q = filters.q.toLowerCase();
      list = list.filter(t => (t.title + " " + t.description).toLowerCase().includes(q));
    }
    if (filters.sortBy === "createdAt") list.sort((a,b)=>b.createdAt - a.createdAt);
    else if (filters.sortBy === "priority") {
      const rank = { High: 3, Medium: 2, Low: 1 };
      list.sort((a,b)=>rank[b.priority] - rank[a.priority]);
    } else list.sort((a,b)=>b.updatedAt - a.updatedAt);
    return list;
  }, [tasks, filters]);

  function handleCreate(payload) {
    addTask(payload);
    toast.push("Task created");
  }
  function handleUpdate(id, payload) {
    updateTask(id, payload);
    toast.push("Task updated");
  }

  function handleEdit(task) {
    setEditing(task);
    setOpenForm(true);
  }

  function onDragEnd(result) {
    const { source, destination, draggableId } = result;
    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    // move between statuses
    if (source.droppableId !== destination.droppableId) {
      moveTask(draggableId, destination.droppableId);
      toast.push(`Moved to ${destination.droppableId}`);
      return;
    }

    // Reordering within column — for simplicity we don't persist explicit order metadata.
    // If you want stable order persistence, add an 'order' field and persist it.
  }

  return (
    <div>
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12}}>
        <h1>Team Workflow Board</h1>
        <div>
          <button className="btn secondary" onClick={() => { setEditing(null); setOpenForm(true); }}>New Task</button>
        </div>
      </div>

      {migrationMessage && <div style={{marginBottom:8}} className="smallMuted">{migrationMessage}</div>}
      {storageError && <div style={{color:"var(--danger)"}}>{storageError}</div>}

      <div className="controls" style={{marginBottom:12}}>
        <input className="input" placeholder="Search" value={filters.q} onChange={e=>setFilters({...filters,q:e.target.value})}/>
        <select className="input" value={filters.priority} onChange={e=>setFilters({...filters,priority:e.target.value})}>
          <option value="">All priorities</option>
          <option>Low</option><option>Medium</option><option>High</option>
        </select>
        <select className="input" value={filters.sortBy} onChange={e=>setFilters({...filters,sortBy:e.target.value})}>
          <option value="updatedAt">Updated</option>
          <option value="createdAt">Created</option>
          <option value="priority">Priority</option>
        </select>
        <button className="btn secondary" onClick={() => { setQuery(filters); toast.push("Filters saved to URL"); }}>Shareable URL</button>
      </div>

      {/* Board */}
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="board">
          {["Backlog","In Progress","Done"].map(status => (
            <TaskColumn status={status} key={status}>
              {visible.filter(t=>t.status===status).map((task, idx) => (
                <div key={task.id} style={{marginBottom:8}}>
                  <TaskCard task={task} onEdit={handleEdit} />
                </div>
              ))}
            </TaskColumn>
          ))}
        </div>
      </DragDropContext>

      <TaskForm open={openForm} onClose={()=>setOpenForm(false)} onSave={(payload)=>{ if (editing) handleUpdate(editing.id, payload); else handleCreate(payload); setOpenForm(false); setEditing(null); }} initial={editing} />
    </div>
  );
}
