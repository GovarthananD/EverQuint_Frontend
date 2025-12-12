import React from "react";
import Card from "../../components/UI/card";
import Tag from "../../components/UI/tag";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
dayjs.extend(relativeTime);

export default function TaskCard({ task, onEdit }) {
  return (
    <Card>
      <div className="cardTop">
        <div style={{fontWeight:700}}>{task.title}</div>
        <div className="smallMuted">{task.priority}</div>
      </div>

      <div className="smallMuted" style={{marginTop:6}}>Assignee: {task.assignee || "—"}</div>
      <div style={{marginTop:8}}>{task.description}</div>

      <div style={{marginTop:8, display:"flex", justifyContent:"space-between", alignItems:"center"}}>
        <div>
          {task.tags?.map(t => <Tag key={t}>{t}</Tag>)}
        </div>
        <div style={{textAlign:"right"}}>
          <div className="smallMuted">{dayjs(task.updatedAt).fromNow()}</div>
          <button className="btn" onClick={() => onEdit(task)} style={{marginTop:6}}>Edit</button>
        </div>
      </div>
    </Card>
  );
}
