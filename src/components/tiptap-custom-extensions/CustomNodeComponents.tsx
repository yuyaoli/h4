import { NodeViewContent, NodeViewWrapper } from '@tiptap/react'
import React from 'react'

export const SlotContentNodeComponent = () => {
  return (
    <NodeViewWrapper className="slot-content-node">
      <div className="drag-handle" contentEditable={false} draggable="true" data-drag-handle />
      <NodeViewContent className="slot-content-node-content" />
    </NodeViewWrapper>
  )
}


export const SlotNodeComponent = () => {
  return (
    <NodeViewWrapper className="slot-node">
      <NodeViewContent className="slot-node-content" />
    </NodeViewWrapper>
  )
}