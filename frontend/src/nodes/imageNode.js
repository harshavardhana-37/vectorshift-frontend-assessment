import { Position } from "reactflow";
import { BaseNode } from "./BaseNode";

export const ImageNode = ({ id }) => {
  return (
    <BaseNode
      title="Image"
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
      <p>Processes image data.</p>
    </BaseNode>
  );
};