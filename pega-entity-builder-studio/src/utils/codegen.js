const JAVA_TYPE_MAP = {
  STRING: 'String',
  DOUBLE: 'Double',
  INTEGER: 'Integer',
  BOOLEAN: 'Boolean',
}

function capitalize(s) {
  if (!s) return s
  return s.charAt(0).toUpperCase() + s.slice(1)
}

export function generateJavaPreview({ entityName, packageName, fields }) {
  const sanitizedName = entityName.replace(/\W/g, '')
  const fieldLines = fields.map(({ fieldName, fieldType }) => `    private ${JAVA_TYPE_MAP[fieldType]} ${fieldName};`).join('\n')
  const allArgsParams = fields.map(({ fieldName, fieldType }) => `${JAVA_TYPE_MAP[fieldType]} ${fieldName}`).join(', ')
  const allArgsBody = fields.map(({ fieldName }) => `        this.${fieldName} = ${fieldName};`).join('\n')
  const constructorAllArgs = `    public ${sanitizedName}(${allArgsParams}) {\n${allArgsBody}\n    }`
  const gettersSetters = fields.map(({ fieldName, fieldType }) => {
    const cap = capitalize(fieldName)
    const javaType = JAVA_TYPE_MAP[fieldType]
    return `    public ${javaType} get${cap}() { return ${fieldName}; }\n    public void set${cap}(${javaType} ${fieldName}) { this.${fieldName} = ${fieldName}; }`
  }).join('\n\n')

  return `package ${packageName};\n\nimport com.example.demopegasystem.models.PegaEntity;\n\n@PegaEntity\npublic class ${sanitizedName} {\n${fieldLines}\n\n    public ${sanitizedName}() { }\n\n${constructorAllArgs}\n\n${gettersSetters}\n}\n`
}
