import { useMemo, useState } from 'react'
import { usePageTitle } from '@/hooks/usePageTitle'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

type Medicamento = {
  id: string
  nome: string
  principioAtivo: string
  categoria: string
  estoque: number
  preco: string
  status: 'Disponível' | 'Estoque crítico' | 'Sem estoque' | 'Controlado'
  vencimento: string
}

const MEDICAMENTOS: Medicamento[] = [
  { id: '001', nome: 'Losartana Potássica 50mg', principioAtivo: 'Losartana', categoria: 'Anti-hipertensivo', estoque: 142, preco: '18,90', status: 'Disponível', vencimento: '03/2027' },
  { id: '002', nome: 'Amoxicilina 500mg', principioAtivo: 'Amoxicilina', categoria: 'Antibiótico', estoque: 58, preco: '24,80', status: 'Disponível', vencimento: '11/2026' },
  { id: '003', nome: 'Dipirona Sódica 500mg', principioAtivo: 'Dipirona', categoria: 'Analgésico', estoque: 320, preco: '12,50', status: 'Disponível', vencimento: '07/2027' },
  { id: '004', nome: 'Metformina 850mg', principioAtivo: 'Metformina', categoria: 'Antidiabético', estoque: 7, preco: '22,40', status: 'Estoque crítico', vencimento: '05/2027' },
  { id: '005', nome: 'Atorvastatina 20mg', principioAtivo: 'Atorvastatina', categoria: 'Hipolipemiante', estoque: 94, preco: '31,60', status: 'Disponível', vencimento: '01/2028' },
  { id: '006', nome: 'Ritalina 10mg', principioAtivo: 'Metilfenidato', categoria: 'Psicoestimulante', estoque: 30, preco: '54,00', status: 'Controlado', vencimento: '09/2026' },
  { id: '007', nome: 'Insulina Glargina 100UI', principioAtivo: 'Insulina Glargina', categoria: 'Antidiabético', estoque: 0, preco: '89,90', status: 'Sem estoque', vencimento: '—' },
  { id: '008', nome: 'Omeprazol 20mg', principioAtivo: 'Omeprazol', categoria: 'Antiulceroso', estoque: 215, preco: '9,90', status: 'Disponível', vencimento: '12/2027' },
  { id: '009', nome: 'Alprazolam 0,5mg', principioAtivo: 'Alprazolam', categoria: 'Ansiolítico', estoque: 12, preco: '28,00', status: 'Controlado', vencimento: '06/2027' },
  { id: '010', nome: 'Dorflex 35mg', principioAtivo: 'Orfenadrina + Dipirona', categoria: 'Analgésico', estoque: 3, preco: '16,80', status: 'Estoque crítico', vencimento: '04/2027' },
]

function statusClass(status: string) {
  switch (status) {
    case 'Disponível': return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
    case 'Estoque crítico': return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
    case 'Sem estoque': return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
    case 'Controlado': return 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500'
    default: return ''
  }
}

export default function MedicamentosPage() {
  usePageTitle('Medicamentos')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selected, setSelected] = useState<string[]>([])

  const filtered = useMemo(
    () =>
      MEDICAMENTOS.filter((r) => {
        if (search && !r.nome.toLowerCase().includes(search.toLowerCase()) && !r.principioAtivo.toLowerCase().includes(search.toLowerCase())) return false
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
        <h1 className="text-title-sm font-bold text-heading">Medicamentos</h1>
        <p className="mt-1 text-sm text-muted">Gerencie o estoque de medicamentos e controle os prazos de validade.</p>
      </div>

      <CardComponent
        title="Estoque de medicamentos"
        subtitle="Filtre por status e pesquise por nome ou princípio ativo"
        icon="pill"
        toolbar={
          <div className="flex items-center gap-2">
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <IconBase name="search" size={16} />
              </span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Nome ou princípio ativo..."
                className="h-9 w-52 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
            >
              <option value="">Todos</option>
              <option value="Disponível">Disponível</option>
              <option value="Estoque crítico">Estoque crítico</option>
              <option value="Sem estoque">Sem estoque</option>
              <option value="Controlado">Controlado</option>
            </select>
            <button className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-500 px-3 text-sm font-medium text-white hover:bg-brand-600">
              <IconBase name="plus" size={15} /> Adicionar
            </button>
          </div>
        }
        footer={
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Mostrando {filtered.length} de {MEDICAMENTOS.length} medicamentos</span>
            <div className="flex items-center gap-1">
              <button className="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Anterior</button>
              <button className="rounded-md bg-brand-500 px-2.5 py-1 text-white">1</button>
              <button className="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">2</button>
              <button className="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Próximo</button>
            </div>
          </div>
        }
      >
        {selected.length > 0 && (
          <div className="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
            <span className="font-medium text-brand-700 dark:text-brand-400">
              {selected.length} {selected.length === 1 ? 'item selecionado' : 'itens selecionados'}
            </span>
            <div className="flex gap-2">
              <button className="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">
                Exportar
              </button>
              <button className="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">
                Excluir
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
                <th className="py-3 pr-4 font-medium">Cód.</th>
                <th className="py-3 pr-4 font-medium">Nome / Princípio Ativo</th>
                <th className="py-3 pr-4 font-medium">Categoria</th>
                <th className="py-3 pr-4 font-medium">Estoque</th>
                <th className="py-3 pr-4 font-medium">Preço</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 pr-4 font-medium">Validade</th>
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
                  <td className="py-3 pr-4 font-mono text-xs text-muted">#{row.id}</td>
                  <td className="py-3 pr-4">
                    <p className="font-medium text-heading">{row.nome}</p>
                    <p className="text-xs text-muted">{row.principioAtivo}</p>
                  </td>
                  <td className="py-3 pr-4">{row.categoria}</td>
                  <td className="py-3 pr-4 font-medium text-heading">{row.estoque} un.</td>
                  <td className="py-3 pr-4">R$ {row.preco}</td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass(row.status)}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-muted">{row.vencimento}</td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center justify-end gap-1">
                      <button className="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                        <IconBase name="eye" size={16} />
                      </button>
                      <button className="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                        <IconBase name="edit" size={16} />
                      </button>
                      <button className="rounded-md p-1.5 text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/15">
                        <IconBase name="trash" size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={9} className="py-8 text-center text-sm text-muted">Nenhum medicamento encontrado.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardComponent>
    </div>
  )
}
