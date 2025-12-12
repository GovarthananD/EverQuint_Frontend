import React, { useState, useEffect } from "react";
import Modal from "../../components/UI/modal";
import TextInput from "../../components/UI/textInput";
import TextArea from "../../components/UI/textArea";
import Select from "../../components/UI/select";
import { STATUSES, PRIORITIES } from "./taskUtils";
import { useToast } from "../../components/UI/toastProvider";

export default function TaskForm({ open, onClose, onSave, initial }) {
  const [title, setTitle] = useState(initial?.title || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [status, setStatus] = useState(initial?.status || STATUSES[0]);
  const [priority, setPriority] = useState(initial?.priority || PRIORITIES[1]);
  const [assignee, setAssignee] = useState(initial?.assignee || "");
  const [tags, setTags] = useState((initial?.tags || []).join(", "));
  const [errors, setErrors] = useState({});
  const toast = useToast();

  useEffect(() => {
    if (!open) return;
    setTitle(initial?.title || "");
    setDescription(initial?.description || "");
    setStatus(initial?.status || STATUSES[0]);
    setPriority(initial?.priority || PRIORITIES[1]);
    setAssignee(initial?.assignee || "");
    setTags((initial?.tags || []).join(", "));
    setErrors({});
  }, [open, initial]);

  function validate() {
    const e = {};
    if (!title.trim()) e.title = "Title is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSave() {
    if (!validate()) return;
    const payload = {
      title: title.trim(),
      description,
      status,
      priority,
      assignee,
      tags: tags.split(",").map(s=>s.trim()).filter(Boolean)
    };
    onSave(payload);
    toast.push("Task saved");
    onClose();
  }

  return (
    <Modal open={open} onClose={onClose} title={initial ? "Edit Task" : "New Task"}>
      <div>
        <div className="field">
          <div className="label">Title</div>
          <input className="input" value={title} onChange={(e)=>setTitle(e.target.value)} />
          {errors.title && <div role="alert" style={{color:"var(--danger)"}}>{errors.title}</div>}
        </div>

        <div className="field">
          <div className="label">Description</div>
          <textarea className="textarea" value={description} onChange={(e)=>setDescription(e.target.value)} />
        </div>

        <div className="formGrid">
          <label className="field">
            <div className="label">Status</div>
            <select className="input" value={status} onChange={(e)=>setStatus(e.target.value)}>
              {STATUSES.map(s=> <option key={s} value={s}>{s}</option>)}
            </select>
          </label>

          <label className="field">
            <div className="label">Priority</div>
            <select className="input" value={priority} onChange={(e)=>setPriority(e.target.value)}>
              {PRIORITIES.map(p=> <option key={p} value={p}>{p}</option>)}
            </select>
          </label>
        </div>

        <div className="field">
          <div className="label">Assignee</div>
          <input className="input" value={assignee} onChange={(e)=>setAssignee(e.target.value)} />
        </div>

        <div className="field">
          <div className="label">Tags (comma separated)</div>
          <input className="input" value={tags} onChange={(e)=>setTags(e.target.value)} />
        </div>

        <div style={{display:"flex", justifyContent:"flex-end", gap:8}}>
          <button className="btn secondary" onClick={onClose}>Cancel</button>
          <button className="btn primary" onClick={handleSave}>{initial ? "Save" : "Create"}</button>
        </div>
      </div>
    </Modal>
  );
}
