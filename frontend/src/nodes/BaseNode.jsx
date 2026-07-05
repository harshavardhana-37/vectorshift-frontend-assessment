import React from "react";
import { Handle } from "reactflow";

/**
 * BaseNode - a reusable base node component for React Flow diagrams.
 * Props:
 *   - title: string, the node title
 *   - children: ReactNode, the node content
 *   - handles: array of { type: 'source' | 'target', position: 'left' | 'right' | 'top' | 'bottom', id?: string }
 *   - style: object, optional style overrides
 */
const cardStyle = {
  background: "#fff",
  border: "1px solid #e2e8f0",
  borderRadius: 12,
  padding: "16px 20px",
  minWidth: 180,
  boxShadow: "0 4px 16px rgba(16,30,54,0.07)",
  position: "relative",
  fontFamily: "inherit",
};

export const BaseNode = ({ title, children, handles = [], style }) => {
  return (
    <div style={{ ...cardStyle, ...style }}>
      <div style={{ fontWeight: 700, marginBottom: 8, fontSize: 17 }}>{title}</div>
      <div>{children}</div>
      {handles.map((handle, idx) => (
        <Handle
          key={handle.id || `${handle.type}-${handle.position}-${idx}`}
          type={handle.type}
          position={handle.position}
          id={handle.id}
          style={{
            background: handle.type === "source" ? "#38bdf8" : "#818cf8",
            width: 12,
            height: 12,
            border: "2px solid #fff",
          }}
        />
      ))}
    </div>
  );
};