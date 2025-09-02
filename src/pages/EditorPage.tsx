
import { SlotContentNode,SlotNode,ScriptDoc } from "@/components/tiptap-custom-extensions/CustomNodes"
import { Text as TiptapText } from "@tiptap/extension-text"
import { Paragraph } from "@tiptap/extension-paragraph"
import Bold from '@tiptap/extension-bold'
import Italic from '@tiptap/extension-italic'
import Underline from '@tiptap/extension-underline'
import Strike from '@tiptap/extension-strike'
import Highlight from '@tiptap/extension-highlight'
import { Editor } from "@tiptap/core"
import { useEditorStore, type NodeInfo } from "../store/EditorStore"
import { useEditor, EditorContent, EditorContext, useCurrentEditor } from "@tiptap/react"
import { BubbleMenu } from "@tiptap/react/menus"
import {Button,Box,HStack,VStack,Text,Badge,IconButton,Checkbox} from "@chakra-ui/react"
import { toaster} from "@/components/ui/toaster"
import { useMemo, useEffect, useState } from "react"
import { ToolBarButton, BubbleMenuButton } from "@/components/ui/Buttons"
import History from '@tiptap/extension-history'
import TextAlign from '@tiptap/extension-text-align'
import { validateImportedDocument } from "@/utils/ScriptValidate"
//更多按钮



// 工具栏组件
function Toolbar({ viewLevels, onToggleLevel }: { 
  viewLevels: Record<string, boolean>, 
  onToggleLevel: (level: 'H1' | 'H2' | 'H3' | 'H4' | 'H5') => void 
}) {
  const { isMenuExpanded, toggleMenu } = useEditorStore()
  const { editor } = useCurrentEditor()

  const handleToggleMenu = () => {
    toggleMenu()
  }

  const handleAddSlot = () => {
    if (editor) {
      const slotId = `slot-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      const nodeId = `node-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      editor.commands.focus('end')
      editor.commands.insertContent(`<div data-type="slotNode" data-slot-id="${slotId}" data-node-id="${nodeId}"><div data-type="slotContentNode" content-level="H1" data-node-id="content-${Date.now()}">hello</div></div>`)
      
    }
  }
  const handleHighlight = (color?: string) => {
    if (editor) {
      if (color) {
        editor.commands.toggleHighlight({ color })
      } else {
        editor.commands.toggleHighlight()
      }
    }
  }
  const handleExportJSON = () => {
    if (editor) {
      const content = editor.getJSON()
      const jsonString = JSON.stringify(content, null, 2)
      const blob = new Blob([jsonString], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `editor-content-${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.json`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    }
  }
  const handleImportJSON = () => {
    if (!editor) return
    
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.json'
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (!file) return
      
      const reader = new FileReader()
      reader.onload = async (event) => {
        try {
          const jsonContent = JSON.parse(event.target?.result as string)
          
          // 使用简化的校验逻辑：先校验新版本，如果不是就转换后再校验
          const validation = await validateImportedDocument(jsonContent)
          
          if (!validation.success) {
            alert(`导入失败：${validation.error}`)
            return
          }
          
          // 校验通过，设置内容
          editor.commands.setContent(validation.data)
          alert(validation.message || 'JSON文档导入成功！')
          
        } catch (error) {
          console.error('JSON解析错误:', error)
          alert('JSON文件格式错误，请检查文件内容')
        }
      }
      reader.readAsText(file)
    }
    input.click()
  }

  const handleBold = () => {
    if (editor) {
      editor.commands.toggleBold()
    }
  }
  const handleUnderline = () => {
    if (editor) {
      editor.commands.toggleUnderline()
    }
  }
  const handleStrike = () => {
    if (editor) {
      editor.commands.toggleStrike()
    }
  }
  return (
    <Box
      bg="white"
      borderBottom="1px solid"
      borderColor="gray.200"
      px={4}
      py={3}
      shadow="sm"
      mb={4}
    >
      <HStack gap={4} justify="space-between">
        {/* 左侧：菜单控制 */}
        <HStack gap={3}>
          <ToolBarButton
            onClick={handleToggleMenu}
            label={isMenuExpanded ? '◀' : '▶'}
          />
          
          <Box
            width="1px"
            height="24px"
            bg="gray.200"
          />
          
          <Text fontSize="sm" fontWeight="bold" color="gray.600">
          Yade H5
          </Text>
        </HStack>

        {/* 中间：H1-H5可见性控制 */}
        <HStack gap={4}>
          {(['H1', 'H2', 'H3', 'H4', 'H5'] as const).map((level) => (
            <HStack key={level} gap={2}>
              <Checkbox.Root 
              
                checked={viewLevels[level]}
                onCheckedChange={() => onToggleLevel(level)}
                variant="subtle"
                colorPalette="blue"
                bg="blue.100"
                size="md"
                style={{ width: '16px', height: '16px', outline: 'none' }}
              >
                <Checkbox.HiddenInput />
                <Checkbox.Control 
                  _focusVisible={{
                    outline: "none",
                    boxShadow: "0 0 0 2px var(--chakra-colors-blue-400)", // 自定义 focus 效果
                  }}/>
              </Checkbox.Root>
              <Text fontSize="sm" fontWeight="medium" color="gray.600">
                {level}
              </Text>
            </HStack>
          ))}
          <ToolBarButton onClick={() => handleHighlight()} label="H"/>
          <ToolBarButton onClick={handleBold} label="B"/>
          <ToolBarButton onClick={handleUnderline} label="U"/>
          <ToolBarButton onClick={handleStrike} label="S"/>
        </HStack>

        {/* 右侧：Slot节点操作 */}
        <HStack gap={3}>
          <ToolBarButton onClick={() => handleImportJSON()} label="导入JSON"/>
          <ToolBarButton onClick={() => handleExportJSON()} label="导出JSON"/>
          <ToolBarButton
            onClick={handleAddSlot}
            label="+ 添加Slot"
          />
        </HStack>
      </HStack>
    </Box>
  )
}

// 智能侧边栏组件 - 显示节点大纲并支持跳转
function SmartSidebar() {
  const { editor } = useCurrentEditor()
  const { nodeList, setNodeList, currentNodeId, setCurrentNodeId } = useEditorStore()

  // 扫描文档，生成节点列表 - 只保留Slot节点
  const scanDocument = () => {
    if (!editor) return

    const nodes: NodeInfo[] = []
    
    editor.state.doc.descendants((node, pos) => {
      // 只扫描 slotNode，忽略 slotContentNode
      if (node.type.name === 'slotNode') {
        const slotId = node.attrs.slotId || 'unknown'
        const nodeId = node.attrs.nodeId || `slot-${pos}`
        
        // 获取Slot节点内的内容作为显示文本
        let displayText = `Slot: ${slotId}`
        if (node.content.size > 0) {
          const firstChild = node.firstChild
          if (firstChild && firstChild.textContent) {
            displayText = firstChild.textContent.substring(0, 30) + (firstChild.textContent.length > 30 ? '...' : '')
          }
        }
        
        nodes.push({
          id: nodeId,
          type: 'slotNode',
          slotId: slotId,
          position: pos,
          text: displayText
        })
      }
    })

    setNodeList(nodes)
  }

  // 跳转到指定节点
  const jumpToNode = (nodeInfo: NodeInfo) => {
    if (!editor) return

    try {

      
      // 滚动到视图中 - 使用DOM方法
      const domNode = editor.view.nodeDOM(nodeInfo.position)
      if (domNode && domNode instanceof Element) {
        domNode.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
      
      // 设置当前节点ID
      setCurrentNodeId(nodeInfo.id)
      
      console.log(`跳转到Slot节点: ${nodeInfo.text} (位置: ${nodeInfo.position})`)
    } catch (error) {
      console.error('跳转失败:', error)
    }
  }

  // 监听编辑器更新，重新扫描文档
  useEffect(() => {
    if (editor) {
      const handleUpdate = () => {
        scanDocument()
      }
      
      editor.on('update', handleUpdate)
      editor.on('selectionUpdate', handleUpdate)
      
      // 初始扫描
      scanDocument()
      
      return () => {
        editor.off('update', handleUpdate)
        editor.off('selectionUpdate', handleUpdate)
      }
    }
  }, [editor])



  return (
    <Box
      bg="gray.50"
      border="1px solid"
      borderColor="gray.300"
      p={4}
      minW="300px"

      background="white"
      borderRadius="8px"
      boxShadow="md"
      overflowY="auto"
      h="100%"
    >
      <VStack gap={4} align="stretch">
        <Text fontSize="lg" fontWeight="bold" color="blue.600" >
          目录
        </Text>
        
        <Box>
          <VStack gap={1} align="stretch" fontSize="12px">
            {nodeList.length === 0 ? (
              <Text fontSize="sm" color="gray.500" textAlign="center" py={4}>
                暂无Slot节点
              </Text>
            ) : (
              nodeList.map((node) => (
                <Box 
                  key={node.id}
                  p={2}
                  bg={currentNodeId === node.id ? 'blue.50' : 'white'}

                  borderColor={currentNodeId === node.id ? 'blue.200' : 'gray.200'}
                  borderRadius="6px"
                  cursor="pointer"
                  transition="all 0.2s"
                  _hover={{
                    bg: currentNodeId === node.id ? 'blue.100' : 'gray.50',
                    borderColor: currentNodeId === node.id ? 'blue.300' : 'gray.300'
                  }}
                  onClick={() => jumpToNode(node)}
                >
                  <HStack gap={1} align="stretch" w="100%">
                    {(() => {
                      if (editor) {
                        const editorNode = editor.state.doc.nodeAt(node.position)
                        const title = editorNode?.attrs?.slotTitle || 'Unknown Slot'
                        
                        // 解析标题，查找冒号分隔符
                        const sep = title.includes('：') ? '：' : (title.includes(':') ? ':' : null)
                        
                        if (sep) {
                          // 有冒号：左列右对齐，冒号居中，右列左对齐
                          const [key, value] = title.split(sep, 2)
                          return (
                            <HStack align="center" gap={1} w="100%">
                              <Box flex="1" textAlign="right" pr={1}>
                                <Text color="gray.700" overflow="hidden" textOverflow="ellipsis" whiteSpace="nowrap">
                                  {key.trim()}
                                </Text>
                              </Box>
                              <Box flex="0" w="auto">
                                <Text  color="gray.500" fontWeight="medium">
                                  {sep}
                                </Text>
                              </Box>
                              <Box flex="1" textAlign="left" pl={0}>
                                <Text  color="gray.700" overflow="hidden" textOverflow="ellipsis" whiteSpace="nowrap">
                                  {value?.trim() || ''}
                                </Text>
                              </Box>
                            </HStack>
                          )
                        } else {
                          // 无冒号：整行居中
                          return (
                            <Box textAlign="center" w="100%">
                              <Text color="gray.700" title={title} overflow="hidden" textOverflow="ellipsis" whiteSpace="nowrap">
                                {title}
                              </Text>
                            </Box>
                          )
                        }
                      }
                      return (
                        <Box textAlign="center" w="100%">
                          <Text color="gray.700">
                            Unknown Slot
                          </Text>
                        </Box>
                      )
                    })()}
                  
                  </HStack>
                </Box>
              ))
            )}
          </VStack>
        </Box>
        
        <Box
          height="1px"
          bg="gray.200"
          my={4}
        />
        
   </VStack>
  </Box>
  )
  
}


// 主编辑器视图
function EditorView() {
  const content = useEditorStore((s) => s.content)
  const setContent = useEditorStore((s) => s.setContent)
  const { isMenuExpanded } = useEditorStore()
  const [viewLevels, setViewLevels] = useState({
    H1: true,
    H2: true,
    H3: true,
    H4: true,
    H5: true
  })
  const extensions = useMemo(
    () => [SlotContentNode, SlotNode, 
      ScriptDoc, TiptapText, Paragraph, 
      Bold, Italic, Underline, 
      Strike,Highlight.configure({ multicolor: true }),
      History,
      TextAlign.configure({
        types: ['paragraph'],
      }),
    ],
    []
  )
  
  // 使用 useEditor 创建编辑器实例
  const editor = useEditor({
    extensions: extensions,
    content: content,
    onUpdate: ({ editor }) => {
      setContent(editor.getJSON())
    },
  })

  // Memoize the provider value to avoid unnecessary re-renders
  const providerValue = useMemo(() => ({ editor }), [editor])

  const toggleLevel = (level: 'H1' | 'H2' | 'H3' | 'H4' | 'H5') => {
    setViewLevels(prev => ({
      ...prev,
      [level]: !prev[level]
    }))
  }

  const insertCustomNode = (editor: any, level: string) => {
    if (!editor) return
    
    const { state } = editor
    const { from, to } = state.selection
    const slice = state.doc.slice(from, to)
  
    let innerContent = slice.content.toJSON()
  
    // 🚩 检查是否包含slotNode，如果包含则弹出提示并返回
    const containsSlotNode = (content: any[]): boolean => {
      if (!Array.isArray(content)) return false
      return content.some(item => {
        if (item.type === 'slotNode') return true
        if (item.content && Array.isArray(item.content)) {
          return containsSlotNode(item.content)
        }
        return false
      })
    }
    
    if (containsSlotNode(Array.isArray(innerContent) ? innerContent : [innerContent])) {
      toaster.create({
        type: "error",
        title: "操作失败",
        description: "操作不支持跨Slot节点",
      })
      return  // 只返回，阻止继续执行
    }

    // 🚩 如果全是 inline，就包一层 paragraph
    const allInline = slice.content.childCount > 0 &&
      [...Array(slice.content.childCount).keys()]
        .map(i => slice.content.child(i))
        .every(node => node.isInline)
  
    if (allInline) {
      innerContent = [{
        type: 'paragraph',
        content: innerContent
      }]
    }

    // 🚩 处理跨越多个SlotContent的情况，合并内容
    const mergedContent: any[] = []
    
    // 遍历选中的内容，如果有多个slotContentNode，将它们的内容合并
    if (Array.isArray(innerContent)) {
      for (const item of innerContent) {
        if (item.type === 'slotContentNode') {
          // 如果是slotContentNode，提取其内容并合并
          if (item.content && Array.isArray(item.content)) {
            mergedContent.push(...item.content)
          }
        } else {
          // 其他类型的节点直接添加
          mergedContent.push(item)
        }
      }
    }

    // 如果有合并的内容，使用合并后的内容；否则使用原始内容
    const finalContent = mergedContent.length > 0 ? mergedContent : innerContent

    // 确保内容是有效的块级节点数组
    const validContent = Array.isArray(finalContent) ? finalContent : [finalContent]
    
    // 过滤掉无效的内容，确保只包含有效的块级节点
    const filteredContent = validContent.filter(item => {
      return item && typeof item === 'object' && item.type && 
             ['paragraph', 'heading', 'blockquote', 'codeBlock', 'bulletList', 'orderedList'].includes(item.type)
    })

    // 如果没有有效内容，创建一个默认的段落
    const safeContent = filteredContent.length > 0 ? filteredContent : [{
      type: 'paragraph',
      content: [{ type: 'text', text: '新内容' }]
    }]

    const slotId = `slot-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    const nodeId = `node-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    const contentId = `content-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
  
    editor.chain().focus().insertContent({
        type: 'slotContentNode',
        attrs: { 
          level, 
          nodeId: contentId 
        },
        content: safeContent
    }).run()
  }

  return (
    <EditorContext.Provider value={providerValue}>
      {/* 工具栏 */}
      <Toolbar viewLevels={viewLevels} onToggleLevel={toggleLevel} />
      

      
      {/* 主内容区域 */}
      <Box display="flex" h="calc(100vh - 120px)" overflow="hidden">
        {/* 智能侧边栏 */}
        {isMenuExpanded && <SmartSidebar />}
        
        {/* 编辑器内容区域 - 这是关键：将样式容器和EditorContent结合 */}
        <Box
          flex={2}
          p={6}
          border="1px solid"
          borderColor="gray.200"
          borderRadius="8px"
          data-type="scriptDoc"
          minWidth="800px"
          textAlign="left"
          shadow="md"
          height="auto"
          overflow="auto"
          bg="white"
          data-visible-levels={JSON.stringify(viewLevels)}
        >
          <style>
            {`
              /* 动态CSS控制不同级别的显示/隐藏 */
              [data-visible-levels*='"H1":false'] [content-level="H1"] {
                display: none !important;
              }
              [data-visible-levels*='"H2":false'] [content-level="H2"] {
                display: none !important;
              }
              [data-visible-levels*='"H3":false'] [content-level="H3"] {
                display: none !important;
              }
              [data-visible-levels*='"H4":false'] [content-level="H4"] {
                display: none !important;
              }
              [data-visible-levels*='"H5":false'] [content-level="H5"] {
                display: none !important;
              }
            `}
          </style>
          
          {/* 把编辑器实例"传送"到这里来渲染 */}
          <EditorContent editor={editor} />
          
          {/* Bubble Menu */}
          {editor && (
            <BubbleMenu editor={editor} options={{ placement: 'bottom', offset: 8 }}>
              <div className="bubble-menu" style={{
                backgroundColor: 'white',
                border: '1px solid #ccc',
                borderRadius: '4px',
                padding: '8px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                display: 'flex',
                gap: '4px',
                flexWrap: 'wrap'
              }}>
                {Object.keys(viewLevels).map(level => (
                  <BubbleMenuButton
                    key={level}
                    label={`创建${level}`}
                    onClick={() => insertCustomNode(editor, level)}
                  >
                    {level}
                  </BubbleMenuButton>
                ))}
                <BubbleMenuButton
                  label={<div style={{ width: '16px', height: '16px', backgroundColor: '#bbf7d0', borderRadius: '2px' }}></div>}
                  onClick={() => editor?.commands.toggleHighlight({ color: '#bbf7d0' })}
                >
                </BubbleMenuButton>
                <BubbleMenuButton
                  label={<div style={{ width: '16px', height: '16px', backgroundColor: '#fef08a', borderRadius: '2px' }}></div>}
                  onClick={() => editor?.commands.toggleHighlight({ color: '#fef08a' })}
                >
                </BubbleMenuButton>
                <BubbleMenuButton
                  label={<div style={{ width: '16px', height: '16px', backgroundColor: '#93c5fd', borderRadius: '2px' }}></div>}
                  onClick={() => editor?.commands.toggleHighlight({ color: '#93c5fd' })}
                >
                </BubbleMenuButton>
              </div>
            </BubbleMenu>
          )}
        </Box>
      </Box>

    </EditorContext.Provider>
  )
}

export default function EditorPage() {
  return (

    <Box bg="gray.50" h="100vh-50px" width="100%" borderRadius="16px">
      <style>
        {`
         /* 页面整体背景色 */
          html, body {
            margin: 0;
            padding: 0;
            background-color:rgb(223, 227, 230); 
          }
          /* 隐藏 textarea 和 contenteditable 的默认黑框 */
          textarea:focus,
          [contenteditable="true"]:focus {
            outline: none;
            box-shadow: none;
          }
          
          /* 确保编辑器内容可编辑 */
          .ProseMirror {
            outline: none;
            min-height: 200px;
          }
          
          .ProseMirror p {
            margin: 0.5em 0;
            overflow-wrap: anywhere; 
          }
          /* 选中文本的颜色样式 */
          .ProseMirror ::selection {
            background-color: #bfdbfe; /* 淡蓝色背景 */
          }
          
          .ProseMirror ::-moz-selection {
            background-color: #bfdbfe; /* Firefox兼容 */
          }

          
        `}
      </style>
      
      {/* 编辑器视图 */}
      <EditorView />
    </Box>

  )
}
