import React from "react";
import { Droppable } from "@hello-pangea/dnd";

export default function TaskColumn({ status, children, providedStyle }) {
  return (
    <div className="column">
      <div className="columnHeader">{status}</div>
      <Droppable droppableId={status}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className="columnInner"
            style={{
              background: snapshot.isDraggingOver ? "#f0f9ff" : "transparent",
              minHeight: 120,
              ...providedStyle
            }}
          >
            {children}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}
