import { create } from "zustand"
import { persist } from "zustand/middleware"

// 节点信息类型
export type NodeInfo = {
  id: string
  type: string
  level?: string
  text?: string
  position: number
  slotId?: string
}

// 编辑器存储类型定义
export type EditorStore = {
  content: any
  setContent: (json: any) => void
  isMenuExpanded: boolean
  toggleMenu: () => void
  nodeList: NodeInfo[]
  setNodeList: (nodes: NodeInfo[]) => void
  currentNodeId: string | null
  setCurrentNodeId: (id: string | null) => void
}

// 创建编辑器存储 hook
export const useEditorStore = create<EditorStore>()(
  persist(
    (set) => ({
      content: {
        type: 'scriptDoc',
        content: [
          {
            type: 'slotNode',
            attrs: { slotId: 'slot1' },
            content: [
              {
                type: 'slotContentNode',
                attrs: { level: 'H1' },
                content: [
                  {
                    type: 'paragraph',
                    content: [
                      { type: 'text', text: 'Hello World' }
                    ]
                  }
                ]
              },
              {
                type: 'slotContentNode',
                attrs: { level: 'H2' },
                content: [
                  {
                    type: 'paragraph',
                    content: [
                      { type: 'text', text: 'This is a paragraph' }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      setContent: (json) => set({ content: json }),
      isMenuExpanded: true,
      toggleMenu: () => set((state) => ({ isMenuExpanded: !state.isMenuExpanded })),
      nodeList: [],
      setNodeList: (nodes) => set({ nodeList: nodes }),
      currentNodeId: null,
      setCurrentNodeId: (id) => set({ currentNodeId: id }),
    }),
    { name: "local-script21" } // localStorage key
  )
)
