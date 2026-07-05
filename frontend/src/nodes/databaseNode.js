import { Position } from "reactflow";
import { BaseNode } from "./BaseNode";

export const DatabaseNode = ({ id }) => {  return (
    <BaseNode
      title="DataBase"
      handles={[
        {
          type: "target",
          position: Position.Left,
          id: `${id}-input`,
        },
        {
          type: "source",
          position: Position.Right,
          id: `${id}-output`,
        },
      ]}
    >
      <p>Stores and retrieves data.</p>
    </BaseNode>
  );
};