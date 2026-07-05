// textNode.js

import { useMemo, useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');

  const variables = useMemo(() => {
    const matches = [...currText.matchAll(/{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g)];
    return [...new Set(matches.map((m) => m[1]))];
  }, [currText]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  return (
    <BaseNode
      title="Text"
      handles={[
        ...variables.map((variable, index) => ({
          type: 'target',
          position: Position.Left,
          id: `${id}-${variable}`,
          style: {
            top: `${((index + 1) * 100) / (variables.length + 1)}%`,
          },
        })),
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-output`,
        },
      ]}
    >
      <label>
        Text:
        <textarea
          value={currText}
          onChange={handleTextChange}
          rows={Math.max(2, currText.split('\n').length)}
          style={{
            width: '100%',
            minHeight: '60px',
            resize: 'none',
          }}
        />
      </label>
    </BaseNode>
  );
}
