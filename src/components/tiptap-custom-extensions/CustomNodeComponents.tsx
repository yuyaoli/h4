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
        padding: '8px',
        margin: '4px 0',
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
          right: '4px',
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
          marginRight: '24px',
          minHeight: '32px',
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

  // 判空：没有子节点，或整棵子树没有任何可见文本
  const isEmpty =
    node.childCount === 0 ||
    (node.textContent ?? '').trim().length === 0

  const handleDelete = () => {
    if (!editor) return
    const from = getPos()
    const to = from + node.nodeSize
    editor.chain().focus().deleteRange({ from, to }).run()
  }

  return (
    <NodeViewWrapper
      className="slot-node"
      style={{
        border: '2px dashed #cbd5e0',
        borderRadius: '12px',
        padding: '12px',
        margin: '8px 0',
        backgroundColor: '#f8fafc',
        position: 'relative',
        transition: 'all 0.3s ease',
        minHeight: '64px',
      }}
    >
      {/* 左侧拖拽把手 */}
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

      {/* 只有"空"时才渲染删除按钮 */}
      {isEmpty && (
        <div
          contentEditable={false}
          style={{ position: 'absolute', top: 4, right: 4 }}
        >
          <Button
            size="xs"
            colorScheme="red"
            onMouseDown={(e) => e.preventDefault()} // 避免光标跳动
            onClick={handleDelete}
          >
            删除
          </Button>
        </div>
      )}

      {/* 有按钮时给内容区留出头部空间；没有按钮则不留空行 */}
      <NodeViewContent
        className="slot-node-content"
        style={{
          paddingTop: isEmpty ? '20px' : 0,
          paddingLeft: '24px',
          minHeight: '32px',
        }}
      />
    </NodeViewWrapper>
  )
}