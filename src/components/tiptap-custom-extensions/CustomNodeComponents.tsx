import { NodeViewContent, NodeViewWrapper } from '@tiptap/react'
import React from 'react'
import { useCurrentEditor } from '@tiptap/react'
import { SlotContentNode,SlotNode } from './CustomNodes'
import { Button } from '@chakra-ui/react'

export const SlotContentNodeComponent = () => {
  return (
    <NodeViewWrapper 
      className="slot-content-node"
      style={{
        border: '2px solid #e2e8f0',
        borderRadius: '8px',
        padding: '12px',
        margin: '8px 0',
        backgroundColor: '#f7fafc',
        position: 'relative',
        transition: 'all 0.2s ease',
      }}
    >
      <div 
        className="drag-handle" 
        contentEditable={false} 
        draggable="true" 
        data-drag-handle 
        style={{
          position: 'absolute',
          top: '4px',
          left: '4px',
          width: '16px',
          height: '16px',
          backgroundColor: '#cbd5e0',
          borderRadius: '4px',
          cursor: 'grab',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '10px',
          color: '#4a5568',
        }}
      >
        ⋮⋮
      </div>
      <NodeViewContent 
        className="slot-content-node-content"
        style={{
          marginLeft: '24px',
          minHeight: '40px',
          outline: 'none',
        }}
      />
    </NodeViewWrapper>
  )
}

function handleClick() {
    const { editor } = useCurrentEditor()
    if (editor) {
      console.log(editor.getJSON())
    }
  }

export const SlotNodeComponent = (props: any) => {
  const { editor, getPos, node } = props

  const handleDelete = () => {
    if (editor) {
      // 当前 node 在文档中的位置
      const pos = getPos()
      // 删除从 pos 到 pos + node.nodeSize
      editor.chain().focus().deleteRange({ from: pos, to: pos + node.nodeSize }).run()
    }
  }
  
  return (
    <NodeViewWrapper 
      className="slot-node"
      style={{
        border: '2px dashed #cbd5e0',
        borderRadius: '12px',
        padding: '16px',
        margin: '16px 0',
        backgroundColor: '#f8fafc',
        position: 'relative',
        transition: 'all 0.3s ease',
        minHeight: '80px',
      }}
    >
      {/* 删除按钮 */}
      <div contentEditable={false} style={{ position: 'absolute', top: 4, right: 4 }}>
        <Button
          size="xs"
          colorScheme="red"
          onMouseDown={(e) => e.preventDefault()} // 避免点击时光标乱跳
          onClick={handleDelete}
        >
          删除
        </Button>
      </div>

      {/* 可编辑区域 */}
      <NodeViewContent 
        className="slot-node-content"
        style={{
          paddingTop: '24px',
          minHeight: '40px',
        }}
      />
    </NodeViewWrapper>
  )
}