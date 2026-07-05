// draggableNode.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
  return (
    <div
      style={{
        padding: '18px 24px',
        background: '#f8fafc',
        borderBottom: '1px solid #e2e8f0',
        boxShadow: '0 2px 10px rgba(15,23,42,0.06)',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '14px',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <DraggableNode type='customInput' label='📥 Input' />
        <DraggableNode type='llm' label='🤖 LLM' />
        <DraggableNode type='customOutput' label='📤 Output' />
        <DraggableNode type='text' label='📝 Text' />
        <DraggableNode type='api' label='🌐 API' />
        <DraggableNode type='database' label='🗄 DB' />
        <DraggableNode type='email' label='✉️ Email' />
        <DraggableNode type='delay' label='⏱️ Delay' />
        <DraggableNode type='image' label='🖼️ Image' />
      </div>
    </div>
  );
};
