import { NodeViewContent, NodeViewWrapper } from '@tiptap/react'
import React, { useState, useEffect } from 'react'
import { Button, Input,Box } from '@chakra-ui/react'


export const SlotContentNodeComponent = (props: any) => {
  const { node } = props
  return (
    <NodeViewWrapper 
      className="slot-content-node"
      content-level={node.attrs.level}
      style={{
        border: '2px solid #e2e8f0',
        borderRadius: '8px',
        padding: '8px',
        margin: '4px 0',
        backgroundColor: '#f7fafc',
        position: 'relative',
        transition: 'all 0.2s ease',
      }}
      onMouseEnter={(e: React.MouseEvent<HTMLDivElement>) => {
        const dragHandle = e.currentTarget.querySelector('.drag-handle') as HTMLElement
        if (dragHandle) {
          dragHandle.style.opacity = '1'
        }
      }}
      onMouseLeave={(e: React.MouseEvent<HTMLDivElement>) => {
        const dragHandle = e.currentTarget.querySelector('.drag-handle') as HTMLElement
        if (dragHandle) {
          dragHandle.style.opacity = '0'
        }
      }}
    >
      <Box
        className="drag-handle" 
        contentEditable={false} 
        draggable="true" 
        data-drag-handle 
        style={{
          position: 'absolute',
          top: '4px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '32px',
          height: '12px',
          backgroundColor: '#cbd5e0',
          borderRadius: '6px',
          cursor: 'grab',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '8px',
          color: '#4a5568',
          opacity: 0,
          transition: 'opacity 0.2s ease',
        }}
      >
       <svg width="24" height="8" viewBox="0 0 24 8" fill="none" xmlns="http://www.w3.org/2000/svg">
         <circle cx="4" cy="4" r="1.5" fill="currentColor"/>
         <circle cx="12" cy="4" r="1.5" fill="currentColor"/>
         <circle cx="20" cy="4" r="1.5" fill="currentColor"/>
       </svg>
      </Box>
      
      <Box style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
        <Box
          contentEditable={false}
          style={{
            fontSize: '12px',
            fontWeight: 'bold',
            color: '#4a5568',
            backgroundColor: '#e2e8f0',
            padding: '2px 6px',
            borderRadius: '4px',
            minWidth: '24px',
            textAlign: 'center',
            flexShrink: 0,
          }}
        >
          {node.attrs.level || 'H1'}
        </Box>
        <NodeViewContent 
          className="slot-content-node-content"
          style={{
            flex: 1,
            marginRight: '24px',
            minHeight: '32px',
            outline: 'none',
            color: '#111111',
          }}
        />
      </Box>
    </NodeViewWrapper>
  )
}


export const SlotNodeComponent = (props: any) => {
  const { editor, getPos, node } = props
  
  // 使用本地状态来管理Input的值
  const [localTitle, setLocalTitle] = useState(node.attrs.slotTitle || "新Slot*")

  // 当node.attrs.slotTitle变化时，同步更新本地状态
  useEffect(() => {
    setLocalTitle(node.attrs.slotTitle || "新Slot*")
  }, [node.attrs.slotTitle])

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

  // 处理Input值变化
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalTitle(e.target.value)
  }

  // 处理失去焦点时保存
  const handleTitleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    if (editor && getPos) {
      console.log('localTitle:', localTitle)
      props.updateAttributes({ slotTitle: localTitle })
    }
  }


  return (
    <NodeViewWrapper
      className="slot-node"
      style={{
        border: '2px rgb(129, 135, 141)',
        borderRadius: '12px',
        padding: '12px',
        margin: '8px 0',
        backgroundColor: '#f8fafc',
        position: 'relative',
        transition: 'all 0.3s ease',
        minHeight: '64px',
      }}
      onMouseEnter={(e: React.MouseEvent<HTMLDivElement>) => {
        const dragHandle = e.currentTarget.querySelector('.drag-handle') as HTMLElement
        if (dragHandle) {
          dragHandle.style.opacity = '1'
        }
      }}
      onMouseLeave={(e: React.MouseEvent<HTMLDivElement>) => {
        const dragHandle = e.currentTarget.querySelector('.drag-handle') as HTMLElement
        if (dragHandle) {
          dragHandle.style.opacity = '0'
        }
      }}
    >
      {/* Slot标题输入框 */}
      <Input
        contentEditable={false}  // 防止与TipTap编辑器冲突
        value={localTitle}
        fontSize="18px"
        fontWeight="bold"
        color="gray.700"
        onChange={handleTitleChange}
        onBlur={handleTitleBlur}
        placeholder="输入Slot标题..."
        size="sm"
        border="none"
        _focus={{
          border: "none",
          boxShadow: "none"
        }}
        _hover={{
          border: "none",
          boxShadow: "none"
        }}
        mb={1}
        width="auto"
      />

      <div 
        className="drag-handle" 
        contentEditable={false} 
        draggable="true" 
        data-drag-handle 
        style={{
          position: 'absolute',
          top: '8px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '24px',
          height: '24px',
          backgroundColor: '#cbd5e0',
          borderRadius: '6px',
          cursor: 'grab',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '12px',
          color: '#4a5568',
          opacity: '0',
          transition: 'opacity 0.2s ease',
        }}
      >
        <svg width="24" height="8" viewBox="0 0 24 8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="4" cy="4" r="1.5" fill="currentColor"/>
          <circle cx="12" cy="4" r="1.5" fill="currentColor"/>
          <circle cx="20" cy="4" r="1.5" fill="currentColor"/>
        </svg>
      </div>

      {/* 只有"空"时才渲染删除按钮 */}
      {isEmpty && (
        <div
          contentEditable={false}
          style={{ position: 'absolute', top: 14, right: 14 }}
        >
          <Button
            size="xs"
            colorScheme="red"
            onMouseDown={(e) => e.preventDefault()} // 避免光标跳动
            onClick={handleDelete}
            bg="red.50"
            
            _hover={{
              bg: "red.100",
              color: "red.700"
            }}
          >
            删除
          </Button>
        </div>
      )}

      {/* 有按钮时给内容区留出头部空间；没有按钮则不留空行 */}

      <NodeViewContent
        className="slot-node-content"
        
        style={{
          paddingLeft: '24px',
          minHeight: '32px',
          color: '#111111',
        }}
      />
    </NodeViewWrapper>

  )
}