// TipTap文档格式校验工具

/**
 * 校验JSON数据是否为有效的TipTap文档格式
 * @param data 待校验的JSON数据
 * @returns 校验结果对象
 */
export function validateTipTapDocument(data: any): { 
  success: boolean; 
  error?: string; 
  data?: any 
} {
  try {
    // 基础格式校验
    if (!data || typeof data !== 'object') {
      return {
        success: false,
        error: '无效的JSON格式：数据必须是对象类型'
      }
    }

    // 检查文档类型
    if (data.type !== 'scriptDoc') {
      return {
        success: false,
        error: '文档格式不正确：必须是scriptDoc类型'
      }
    }

    // 检查内容字段
    if (!data.content || !Array.isArray(data.content)) {
      return {
        success: false,
        error: '文档内容格式不正确：content字段必须是数组'
      }
    }

    return {
      success: true,
      data: data
    }
  } catch (error) {
    return {
      success: false,
      error: `JSON解析错误：${error instanceof Error ? error.message : '未知错误'}`
    }
  }
}

/**
 * 校验并处理导入的JSON文档
 * @param jsonContent 解析后的JSON内容
 * @returns 校验结果，包含成功状态、错误信息或处理后的数据
 */
export async function validateImportedDocument(jsonContent: any): Promise<{
  success: boolean;
  data?: any;
  error?: string;
  message?: string;
}> {
  // 首先尝试校验TipTap格式
  const tipTapValidation = validateTipTapDocument(jsonContent)
  if (tipTapValidation.success) {
    return {
      success: true,
      data: tipTapValidation.data,
      message: 'TipTap格式文档校验成功'
    }
  }

  // 如果不是TipTap格式，尝试校验并转换旧版本格式
  try {
    const { validateAndConvertLegacy } = await import('./ScriptMap')
    const legacyValidation = validateAndConvertLegacy(jsonContent)
    
    if (legacyValidation.success) {
      return {
        success: true,
        data: legacyValidation.data,
        message: '旧版本格式文档已成功转换为TipTap格式'
      }
    }

    // 两种格式都不匹配
    return {
      success: false,
      error: `文档格式不支持。TipTap格式错误：${tipTapValidation.error}；旧版本格式错误：${legacyValidation.error}`
    }
  } catch (error) {
    return {
      success: false,
      error: `文档校验失败：${error instanceof Error ? error.message : '未知错误'}`
    }
  }
}
