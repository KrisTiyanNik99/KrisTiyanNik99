import { useId, useState } from 'react'
import { Reorder, motion } from 'framer-motion'

const TYPES = [
  { value: 'STRING', label: 'String' },
  { value: 'DOUBLE', label: 'Double' },
  { value: 'INTEGER', label: 'Integer' },
  { value: 'BOOLEAN', label: 'Boolean' },
]

export default function FieldTable({ fields, setFields }) {
  const [newName, setNewName] = useState('')
  const [newType, setNewType] = useState('STRING')

  const addField = () => {
    const name = newName.trim()
    if (!name) return
    if (fields.some(f => f.fieldName === name)) return
    const id = name
    setFields([...fields, { id, fieldName: name, fieldType: newType }])
    setNewName('')
    setNewType('STRING')
  }

  const removeField = (id) => {
    setFields(fields.filter(f => f.id !== id))
  }

  const updateField = (id, patch) => {
    setFields(fields.map(f => f.id === id ? { ...f, ...patch } : f))
  }

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-12 gap-3 items-end">
        <div className="col-span-6 space-y-2">
          <label className="label">Field Name</label>
          <input className="input w-full" placeholder="username" value={newName} onChange={(e) => setNewName(e.target.value)} />
        </div>
        <div className="col-span-4 space-y-2">
          <label className="label">Type</label>
          <select className="input w-full" value={newType} onChange={(e) => setNewType(e.target.value)}>
            {TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </div>
        <div className="col-span-2">
          <button className="btn btn-muted w-full" onClick={addField}>Add</button>
        </div>
      </div>

      <div className="divide-y divide-border">
        {fields.length === 0 && <div className="text-slate-400 text-sm py-4">No fields yet. Add one above.</div>}
        {fields.map((f) => (
          <Reorder.Item key={f.id} value={f} as={motion.div} layout className="grid grid-cols-12 gap-3 items-center py-3">
            <div className="col-span-6 flex items-center gap-2">
              <span className="cursor-grab select-none text-slate-400">↕</span>
              <input className="input w-full" value={f.fieldName} onChange={(e) => updateField(f.id, { fieldName: e.target.value })} />
            </div>
            <div className="col-span-4">
              <select className="input w-full" value={f.fieldType} onChange={(e) => updateField(f.id, { fieldType: e.target.value })}>
                {TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </div>
            <div className="col-span-2 flex justify-end">
              <button className="btn btn-muted" onClick={() => removeField(f.id)}>Remove</button>
            </div>
          </Reorder.Item>
        ))}
      </div>
    </div>
  )
}
