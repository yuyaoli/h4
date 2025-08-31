
import { SlotContentNode,SlotNode,ScriptDoc } from "@/components/tiptap-custom-extensions/CustomNodes"
import { Text } from "@tiptap/extension-text"
import { Paragraph } from "@tiptap/extension-paragraph"
import { StarterKit } from "@tiptap/starter-kit"
import { useEditorStore } from "../store/EditorStore"
import {EditorProvider,useCurrentEditor,EditorContent} from "@tiptap/react"
import {Button,Box,HStack} from "@chakra-ui/react"

function EditorView() {
  const content = useEditorStore((s) => s.content)
  const setContent = useEditorStore((s) => s.setContent)
  const extensions = [ SlotContentNode, SlotNode, ScriptDoc, Text, Paragraph]
    
  return <> 

   <EditorProvider
   
   extensions={extensions} 
   content={content} 
   immediatelyRender={false}
   onUpdate={(e) => setContent(e.editor.getJSON())}
   slotBefore={<InnerButtons />}
   >
    
   </EditorProvider>
   </>
}
function InnerButtons() {
    const { editor } = useCurrentEditor()
    return (
      <Button onClick={() => {
        if (editor) {
          console.log(editor.getJSON())   // ✅ 可以访问 editor 实例
        }
      }}>
        打印内容
      </Button>
    )
  }
export default function EditorPage() {
  return (
    <> 
    <div style={{ padding: 24 }}>

      <EditorView />
    </div>
    </>

  )
}
