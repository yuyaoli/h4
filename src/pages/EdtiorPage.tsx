
import { SlotContentNode,SlotNode,ScriptDoc } from "@/components/tiptap-custom-extensions/CustomNodes"
import { Text } from "@tiptap/extension-text"
import { Paragraph } from "@tiptap/extension-paragraph"
import { StarterKit } from "@tiptap/starter-kit"
import { useEditorStore } from "../store/EditorStore"
import {EditorProvider,useCurrentEditor,EditorContent} from "@tiptap/react"
import {Button,Box,HStack} from "@chakra-ui/react"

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

function ClearEditorButton() {
  const { editor } = useCurrentEditor()
  return (
    <Button onClick={() => {
      if (editor) {
        editor.commands.setContent('')
      }
    }}>
      清空编辑器
    </Button>
  )
}

function AddSlotButton() {
  const { editor } = useCurrentEditor()
  return (
    <Button onClick={() => {
      if (editor) {
        const slotId = `slot-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
        editor.commands.insertContent(`<div data-type="slotNode" data-slot-id="${slotId}"><div data-type="slotContentNode" content-level="H1">hello</div></div>`)
      }
    }}>
      添加Slot
    </Button>
  )
}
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
   slotBefore={<><InnerButtons /><AddSlotButton /><ClearEditorButton /></>}
   >
    
   </EditorProvider>
   </>
}


export default function EditorPage() {
  return (
    <>
      <style>
        {`
          /* 隐藏 textarea 和 contenteditable 的默认黑框 */
          textarea:focus,
          [contenteditable="true"]:focus {
            outline: none;
            box-shadow: none; /* 可选，去掉阴影 */
          }
        `}
      </style>
      <Box
        p={6}                // 相当于 padding: 24px
        border="1px solid #e2e8f0"
        borderRadius="8px"
        data-type="scriptDoc" // ✅ 保持你的 data-attr
        minWidth="600px"
        textAlign="left"
        shadow="md"
        height = "auto"
        overflow="auto"
      >
        <EditorView />
      </Box>
    </>
  )
}
