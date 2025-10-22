import Editor from '@monaco-editor/react'

export default function CodePreview({ code, language = 'java' }) {
  return (
    <div className="overflow-hidden rounded-lg border border-border">
      <Editor
        height="380px"
        defaultLanguage={language}
        theme="vs-dark"
        value={code}
        options={{
          readOnly: true,
          minimap: { enabled: false },
          fontSize: 14,
          scrollBeyondLastLine: false,
          wordWrap: 'on',
          lineNumbers: 'on',
        }}
      />
    </div>
  )
}
