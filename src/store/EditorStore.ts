import { create } from "zustand"
import { persist } from "zustand/middleware"

// 编辑器存储类型定义
export type EditorStore = {
  content: any
  setContent: (json: any) => void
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
    }),
    { name: "local-script7" } // localStorage key
  )
)
