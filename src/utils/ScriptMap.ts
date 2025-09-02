// 旧版本应用数据格式类型定义
interface LegacyContent {
  id: string
  view: string
  content: string
  order: number
  enabled: boolean
}

interface LegacySlot {
  id: string
  title: string
  contents: LegacyContent[]
}

interface LegacyScript {
  id: string
  name: string
  slots: LegacySlot[]
  version: number
  createdAt: string
  updatedAt: string
}

// 校验是否为旧版本应用格式
export function isLegacyFormat(data: any): data is LegacyScript {
  if (!data || typeof data !== 'object') {
    return false
  }

  // 检查必要的顶级字段
  if (!data.id || !data.name || !Array.isArray(data.slots) || typeof data.version !== 'number') {
    return false
  }

  // 检查slots数组格式
  return data.slots.every((slot: any) => {
    if (!slot || typeof slot !== 'object') {
      return false
    }

    // 检查slot必要字段
    if (!slot.id || !slot.title || !Array.isArray(slot.contents)) {
      return false
    }

    // 检查contents数组格式
    return slot.contents.every((content: any) => {
      return content &&
             typeof content === 'object' &&
             typeof content.id === 'string' &&
             typeof content.view === 'string' &&
             typeof content.content === 'string' &&
             typeof content.order === 'number' &&
             typeof content.enabled === 'boolean'
    })
  })
}

// 将旧版本格式转换为TipTap节点格式
export function convertLegacyToTipTap(legacyData: LegacyScript): any {
  const slotNodes = legacyData.slots.map(slot => {
    // 按order排序contents
    const sortedContents = [...slot.contents].sort((a, b) => a.order - b.order)
    
    const slotContentNodes = sortedContents.map(content => ({
      type: 'slotContentNode',
      attrs: {
        level: content.view,
        nodeId: content.id,
        enabled: content.enabled
      },
      content: content.content ? [
        {
          type: 'paragraph',
          content: [
            {
              type: 'text',
              text: content.content
            }
          ]
        }
      ] : [
        {
          type: 'paragraph',
          content: []
        }
      ]
    }))

    return {
      type: 'slotNode',
      attrs: {
        slotId: slot.id,
        slotTitle: slot.title,
        nodeId: `node-${slot.id}`
      },
      content: slotContentNodes
    }
  })

  return {
    type: 'scriptDoc',
    content: slotNodes
  }
}

// 综合函数：校验并转换旧版本格式
export function validateAndConvertLegacy(data: any): { success: boolean; data?: any; error?: string } {
  try {
    if (!isLegacyFormat(data)) {
      return {
        success: false,
        error: '数据格式不符合旧版本应用格式'
      }
    }

    const convertedData = convertLegacyToTipTap(data)
    
    return {
      success: true,
      data: convertedData
    }
  } catch (error) {
    return {
      success: false,
      error: `转换过程中发生错误: ${error instanceof Error ? error.message : '未知错误'}`
    }
  }
}
