import { useMemo, useState } from 'react'
import { usePageTitle } from '@/hooks/usePageTitle'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

type Receita = {
  id: string
  numero: string
  paciente: string
  medico: string
  crm: string
  medicamento: string
  tipo: 'Comum' | 'Controlada B1' | 'Controlada B2' | 'Antimicrobiano'
  status: 'Aguardando' | 'Dispensada' | 'Retida' | 'Vencida' | 'Recusada'
  data: string
}

const RECEITAS: Receita[] = [
  { id: '1', numero: 'REC-00841', paciente: 'João Pereira', medico: 'Dr. Carlos Mendonça', crm: 'CRM/SP 12345', medicamento: 'Amoxicilina 500mg', tipo: 'Antimicrobiano', status: 'Aguardando', data: '28/06/2026' },
  { id: '2', numero: 'REC-00840', paciente: 'Maria Oliveira', medico: 'Dra. Ana Lima', crm: 'CRM/RJ 67890', medicamento: 'Alprazolam 0,5mg', tipo: 'Controlada B1', status: 'Dispensada', data: '27/06/2026' },
  { id: '3', numero: 'REC-00839', paciente: 'Carlos Braga', medico: 'Dr. Fábio Souza', crm: 'CRM/SP 11223', medicamento: 'Ritalina 10mg', tipo: 'Controlada B2', status: 'Retida', data: '27/06/2026' },
  { id: '4', numero: 'REC-00838', paciente: 'Fernanda Castro', medico: 'Dra. Patrícia Nunes', crm: 'CRM/MG 44556', medicamento: 'Losartana 50mg', tipo: 'Comum', status: 'Dispensada', data: '26/06/2026' },
  { id: '5', numero: 'REC-00837', paciente: 'Roberto Alves', medico: 'Dr. Marcelo Pinto', crm: 'CRM/SP 78901', medicamento: 'Clonazepam 2mg', tipo: 'Controlada B1', status: 'Aguardando', data: '26/06/2026' },
  { id: '6', numero: 'REC-00836', paciente: 'Lucia Ferreira', medico: 'Dr. Eduardo Reis', crm: 'CRM/RJ 33445', medicamento: 'Ciprofloxacino 500mg', tipo: 'Antimicrobiano', status: 'Dispensada', data: '25/06/2026' },
  { id: '7', numero: 'REC-00835', paciente: 'André Gomes', medico: 'Dra. Juliana Costa', crm: 'CRM/SP 99001', medicamento: 'Metadona 5mg', tipo: 'Controlada B2', status: 'Vencida', data: '01/06/2026' },
  { id: '8', numero: 'REC-00834', paciente: 'Priscila Melo', medico: 'Dr. Renato Dias', crm: 'CRM/MG 55667', medicamento: 'Diazepam 5mg', tipo: 'Controlada B1', status: 'Recusada', data: '24/06/2026' },
]

function statusClass(status: string) {
  switch (status) {
    case 'Dispensada': return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
    case 'Aguardando': return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
    case 'Retida': return 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500'
    case 'Vencida': return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
    case 'Recusada': return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
    default: return ''
  }
}

function tipoClass(tipo: string) {
  switch (tipo) {
    case 'Comum': return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
    case 'Controlada B1': return 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-400'
    case 'Controlada B2': return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
    case 'Antimicrobiano': return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
    default: return ''
  }
}

export default function ReceitasPage() {
  usePageTitle('Receitas')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selected, setSelected] = useState<string[]>([])

  const filtered = useMemo(
    () =>
      RECEITAS.filter((r) => {
        if (search && !r.paciente.toLowerCase().includes(search.toLowerCase()) && !r.numero.toLowerCase().includes(search.toLowerCase())) return false
        if (statusFilter && r.status !== statusFilter) return false
        return true
      }),
    [search, statusFilter]
  )

  const allSelected = filtered.length > 0 && filtered.every((r) => selected.includes(r.id))

  function toggleAll() {
    if (allSelected) setSelected([])
    else setSelected(filtered.map((r) => r.id))
  }

  function toggleRow(id: string) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]))
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-title-sm font-bold text-heading">Receitas</h1>
        <p className="mt-1 text-sm text-muted">Controle de receitas médicas, retenção de controlados e dispensação.</p>
      </div>

      <CardComponent
        title="Receitas médicas"
        subtitle="Filtre por status e pesquise por paciente ou número"
        icon="clipboard"
        toolbar={
          <div className="flex items-center gap-2">
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <IconBase name="search" size={16} />
              </span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Paciente ou nº da receita..."
                className="h-9 w-52 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
            >
              <option value="">Todos</option>
              <option value="Aguardando">Aguardando</option>
              <option value="Dispensada">Dispensada</option>
              <option value="Retida">Retida</option>
              <option value="Vencida">Vencida</option>
              <option value="Recusada">Recusada</option>
            </select>
            <button className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-500 px-3 text-sm font-medium text-white hover:bg-brand-600">
              <IconBase name="plus" size={15} /> Registrar
            </button>
          </div>
        }
        footer={
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Mostrando {filtered.length} de {RECEITAS.length} receitas</span>
            <div className="flex items-center gap-1">
              <button className="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Anterior</button>
              <button className="rounded-md bg-brand-500 px-2.5 py-1 text-white">1</button>
              <button className="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Próximo</button>
            </div>
          </div>
        }
      >
        {selected.length > 0 && (
          <div className="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
            <span className="font-medium text-brand-700 dark:text-brand-400">
              {selected.length} {selected.length === 1 ? 'receita selecionada' : 'receitas selecionadas'}
            </span>
            <div className="flex gap-2">
              <button className="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">
                Exportar
              </button>
            </div>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-themed text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="w-12 py-3">
                  <input type="checkbox" checked={allSelected} onChange={toggleAll}
                    className="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800" />
                </th>
                <th className="py-3 pr-4 font-medium">Número</th>
                <th className="py-3 pr-4 font-medium">Paciente</th>
                <th className="py-3 pr-4 font-medium">Médico / CRM</th>
                <th className="py-3 pr-4 font-medium">Medicamento</th>
                <th className="py-3 pr-4 font-medium">Tipo</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 pr-4 font-medium">Data</th>
                <th className="py-3 pr-4 text-right font-medium">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-themed">
              {filtered.map((row) => (
                <tr key={row.id} className="text-body">
                  <td className="py-3">
                    <input type="checkbox" checked={selected.includes(row.id)} onChange={() => toggleRow(row.id)}
                      className="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800" />
                  </td>
                  <td className="py-3 pr-4 font-mono text-xs text-muted">{row.numero}</td>
                  <td className="py-3 pr-4 font-medium text-heading">{row.paciente}</td>
                  <td className="py-3 pr-4">
                    <p className="text-heading">{row.medico}</p>
                    <p className="text-xs text-muted">{row.crm}</p>
                  </td>
                  <td className="py-3 pr-4">{row.medicamento}</td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${tipoClass(row.tipo)}`}>
                      {row.tipo}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass(row.status)}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-muted">{row.data}</td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center justify-end gap-1">
                      <button className="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                        <IconBase name="eye" size={16} />
                      </button>
                      <button className="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                        <IconBase name="edit" size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={9} className="py-8 text-center text-sm text-muted">Nenhuma receita encontrada.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardComponent>
    </div>
  )
}
