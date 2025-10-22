import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { motion, Reorder } from 'framer-motion'
import { getEntities, generateEntity } from '../api/entities'
import EntityForm from '../components/EntityForm'
import FieldTable from '../components/FieldTable'
import CodePreview from '../components/CodePreview'
import EntityList from '../components/EntityList'
import { generateJavaPreview } from '../utils/codegen'

const DEFAULT_PACKAGE = 'com.example.demopegasystem.models'

export default function Studio() {
  const [entityName, setEntityName] = useState('Employee')
  const [packageName, setPackageName] = useState(DEFAULT_PACKAGE)
  const [fields, setFields] = useState([
    { id: 'username', fieldName: 'username', fieldType: 'STRING' },
    { id: 'password', fieldName: 'password', fieldType: 'STRING' },
    { id: 'salary', fieldName: 'salary', fieldType: 'DOUBLE' },
    { id: 'position', fieldName: 'position', fieldType: 'STRING' },
  ])

  const [entities, setEntities] = useState([])
  const [loadingEntities, setLoadingEntities] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const preview = useMemo(() => generateJavaPreview({ entityName, packageName, fields }), [entityName, packageName, fields])

  useEffect(() => {
    const load = async () => {
      setLoadingEntities(true)
      try {
        const list = await getEntities()
        setEntities(list)
      } catch (e) {
        console.error(e)
        toast.error('Failed to load entities')
      } finally {
        setLoadingEntities(false)
      }
    }
    load()
  }, [])

  const onGenerate = async () => {
    if (!entityName.trim()) {
      toast.error('Entity name is required')
      return
    }
    if (fields.length === 0) {
      toast.error('Add at least one field')
      return
    }
    setSubmitting(true)
    try {
      await generateEntity({ entityName, fields: fields.map(({ fieldName, fieldType }) => ({ fieldName, fieldType })) })
      toast.success('Entity generated successfully')
      const list = await getEntities()
      setEntities(list)
    } catch (e) {
      console.error(e)
      toast.error('Generation failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <section className="lg:col-span-2 space-y-4">
        <div className="card p-4">
          <EntityForm
            entityName={entityName}
            setEntityName={setEntityName}
            packageName={packageName}
            setPackageName={setPackageName}
            onGenerate={onGenerate}
            submitting={submitting}
          />
        </div>

        <div className="card p-4">
          <h3 className="font-semibold mb-3">Fields</h3>
          <Reorder.Group axis="y" values={fields} onReorder={setFields}>
            <FieldTable fields={fields} setFields={setFields} />
          </Reorder.Group>
        </div>

        <div className="card p-4">
          <h3 className="font-semibold mb-3">Generated Code Preview</h3>
          <CodePreview code={preview} language="java" />
        </div>
      </section>

      <section className="space-y-4">
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Existing Entities</h3>
            {loadingEntities && <span className="text-xs text-slate-400">Loading…</span>}
          </div>
          <EntityList entities={entities} />
        </div>

        <motion.div className="card p-4" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h3 className="font-semibold mb-2">Tips</h3>
          <ul className="list-disc pl-5 text-sm text-slate-300 space-y-1">
            <li>Drag fields to reorder constructor and getters/setters.</li>
            <li>Click Generate to create files via Spring Boot.</li>
          </ul>
        </motion.div>
      </section>
    </div>
  )
}
