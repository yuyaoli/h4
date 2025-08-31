import { useEffect } from "react"
import { useEditor, EditorContent } from "@tiptap/react"
import { SlotContentNode,SlotNode,ScriptDoc } from "@/components/tiptap-custom-extensions/CustomNodes"
import { Text } from "@tiptap/extension-text"
import { Paragraph } from "@tiptap/extension-paragraph"
import { StarterKit } from "@tiptap/starter-kit"
import { useEditorStore } from "../store/EditorStore"
import {EditorProvider} from "@tiptap/react"
// ---- 组件里创建 editor，并与 store 双向同步 ----
function EditorView() {
  const content = useEditorStore((s) => s.content)
  const setContent = useEditorStore((s) => s.setContent)

  const extensions = [ SlotContentNode, SlotNode, ScriptDoc, Text, Paragraph, StarterKit]
    
  return <EditorProvider
   extensions={extensions} 
   content={content} 
   immediatelyRender={false}
   onUpdate={(e) => setContent(e.editor.getJSON())}
   ></EditorProvider>
}

export default function ZustandPocPage() {
  return (

    <div style={{ padding: 24 }}>
      <EditorView />
    </div>

  )
}
