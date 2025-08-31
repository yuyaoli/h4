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
      content: `
  <h1>Hello World</h1>
  <p>This is a paragraph</p>
  `,
      setContent: (json) => set({ content: json }),
    }),
    { name: "local-script6" } // localStorage key
  )
)
