import { SlotContentNodeComponent, SlotNodeComponent } from "@/components/tiptap-custom-extensions/CustomNodeComponents"
import { Node, mergeAttributes } from '@tiptap/core'
import { ReactNodeViewRenderer } from '@tiptap/react'

// 自定义 Node：带 hidden 属性和级别控制
export const SlotContentNode = Node.create({
    name: 'slotContentNode',
    group: 'block',
    content: 'paragraph+',
    selectable: true,
    draggable: true, // 启用拖拽
  
    addAttributes() {
      return {
        level: {
          default: 'H1',
          parseHTML: el => el.getAttribute('content-level') || 'H1',
          renderHTML: attrs => ({ 'content-level': attrs.level }),
        },
        nodeId: {
          default: null,
          parseHTML: el => el.getAttribute('data-node-id'),
          renderHTML: attrs => attrs.nodeId ? { 'data-node-id': attrs.nodeId } : {},
        }
      }
    },
    addKeyboardShortcuts() {
        return {
          Enter: () => {
            this.editor.commands.insertContent('<p></p>')
            return true // 放行默认行为
          },
          Tab: () => {
            this.editor.commands.toggleTextAlign('center')
            return true
          },
        }
      },
    parseHTML() {
      return [{ tag: 'div[data-type="slotContentNode"]' }]
    },
  
    renderHTML({ HTMLAttributes }) {
      return ['div', mergeAttributes(HTMLAttributes, { 'data-type': 'slotContentNode' }), 0]
    },
    
    addNodeView() {
      return ReactNodeViewRenderer(SlotContentNodeComponent)
    },
  })
  
  // SlotNode：容器节点，只能包含SlotContent
  export const SlotNode = Node.create({
    name: 'slotNode',
    group: 'block',
    content: 'slotContentNode*',
    selectable: false,
    draggable: true, // 启用拖拽
    isolating: true,
  
    addAttributes() {
      return {
        slotId: {
          default: null,
          parseHTML: el => el.getAttribute('data-slot-id'),
          renderHTML: attrs => attrs.slotId ? { 'data-slot-id': attrs.slotId } : {},
        },
        nodeId: {
          default: null,
          parseHTML: el => el.getAttribute('data-node-id'),
          renderHTML: attrs => attrs.nodeId ? { 'data-node-id': attrs.nodeId } : {},
        },
        slotTitle: {
          default: "新Slot*",
          parseHTML: el => el.getAttribute('data-slot-title'),
          renderHTML: attrs => attrs.slotTitle ? { 'data-slot-title': attrs.slotTitle } : {},
        }
      }
    },
  
    parseHTML() {
      return [{ tag: 'div[data-type="slotNode"]' }]
    },
  
    renderHTML({ HTMLAttributes }) {
      return ['div', mergeAttributes(HTMLAttributes, { 'data-type': 'slotNode' }), 0]
    },
    
    addNodeView() {
      return ReactNodeViewRenderer(SlotNodeComponent)
    },
  })
  
  export const ScriptDoc = Node.create({
    name: 'scriptDoc',
    content: 'slotNode+',
    topNode: true,
    selectable: false,
    isolating: true,
    
    addAttributes() {
      return {
        nodeId: {
          default: null,
          parseHTML: el => el.getAttribute('data-node-id'),
          renderHTML: attrs => attrs.nodeId ? { 'data-node-id': attrs.nodeId } : {},
        }
      }
    },
    
    parseHTML() {
      return [{ tag: 'div[data-type="scriptDoc"]' }]
    },
    
    renderHTML({ HTMLAttributes }) {
      return ['div', mergeAttributes(HTMLAttributes, { 'data-type': 'scriptDoc' }), 0]
    },
  })
  