import { useMemo, useState } from 'react'
import { usePageTitle } from '@/hooks/usePageTitle'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

type Venda = {
  id: string
  cliente: string
  itens: number
  total: string
  pagamento: 'Dinheiro' | 'Cartão débito' | 'Cartão crédito' | 'PIX' | 'Convênio'
  status: 'Finalizada' | 'Em andamento' | 'Cancelada' | 'Aguardando receita'
  operador: string
  data: string
}

const VENDAS: Venda[] = [
  { id: '1', cliente: 'Maria Aparecida Costa', itens: 3, total: '98,70', pagamento: 'PIX', status: 'Finalizada', operador: 'Ana Souza', data: '28/06/2026 10:14' },
  { id: '2', cliente: 'João Batista Silva', itens: 1, total: '24,80', pagamento: 'Cartão débito', status: 'Aguardando receita', operador: 'Carlos Lima', data: '28/06/2026 09:41' },
  { id: '3', cliente: 'Fernanda Rocha', itens: 5, total: '156,30', pagamento: 'Convênio', status: 'Finalizada', operador: 'Ana Souza', data: '28/06/2026 08:55' },
  { id: '4', cliente: 'Carlos Alberto Nunes', itens: 2, total: '208,80', pagamento: 'Cartão crédito', status: 'Finalizada', operador: 'Pedro Costa', data: '27/06/2026 17:32' },
  { id: '5', cliente: 'Patrícia Mendes', itens: 1, total: '54,00', pagamento: 'Dinheiro', status: 'Finalizada', operador: 'Carlos Lima', data: '27/06/2026 16:10' },
  { id: '6', cliente: 'Roberto Fonseca', itens: 4, total: '312,50', pagamento: 'PIX', status: 'Cancelada', operador: 'Ana Souza', data: '27/06/2026 15:18' },
  { id: '7', cliente: 'Luciana Barros', itens: 2, total: '47,60', pagamento: 'Cartão débito', status: 'Finalizada', operador: 'Pedro Costa', data: '26/06/2026 14:22' },
  { id: '8', cliente: 'André Luiz Pinto', itens: 3, total: '88,40', pagamento: 'Convênio', status: 'Finalizada', operador: 'Ana Souza', data: '26/06/2026 11:05' },
  { id: '9', cliente: 'Sônia Almeida', itens: 1, total: '18,90', pagamento: 'Dinheiro', status: 'Finalizada', operador: 'Carlos Lima', data: '25/06/2026 16:48' },
  { id: '10', cliente: 'Marcos Vinícius', itens: 6, total: '430,20', pagamento: 'Cartão crédito', status: 'Em andamento', operador: 'Pedro Costa', data: '28/06/2026 10:50' },
]

function statusClass(status: string) {
  switch (status) {
    case 'Finalizada': return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
    case 'Em andamento': return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
    case 'Aguardando receita': return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
    case 'Cancelada': return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
    default: return ''
  }
}

function pagamentoClass(pag: string) {
  switch (pag) {
    case 'PIX': return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
    case 'Convênio': return 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-400'
    case 'Cartão crédito': return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
    default: return 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300'
  }
}

export default function VendasPage() {
  usePageTitle('Vendas')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selected, setSelected] = useState<string[]>([])

  const filtered = useMemo(
    () =>
      VENDAS.filter((r) => {
        if (search && !r.cliente.toLowerCase().includes(search.toLowerCase())) return false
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

  const totalFiltrado = filtered.reduce((sum, r) => sum + parseFloat(r.total.replace(',', '.')), 0)

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-title-sm font-bold text-heading">Vendas</h1>
          <p className="mt-1 text-sm text-muted">Histórico de vendas e dispensações realizadas.</p>
        </div>
        <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <IconBase name="plus" size={16} /> Nova venda
        </button>
      </div>

      <CardComponent
        title="Histórico de vendas"
        subtitle={`Total filtrado: R$ ${totalFiltrado.toFixed(2).replace('.', ',')}`}
        icon="shopping-bag"
        toolbar={
          <div className="flex items-center gap-2">
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <IconBase name="search" size={16} />
              </span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar cliente..."
                className="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
            >
              <option value="">Todos</option>
              <option value="Finalizada">Finalizada</option>
              <option value="Em andamento">Em andamento</option>
              <option value="Aguardando receita">Aguardando receita</option>
              <option value="Cancelada">Cancelada</option>
            </select>
          </div>
        }
        footer={
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Mostrando {filtered.length} de {VENDAS.length} vendas</span>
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
              {selected.length} {selected.length === 1 ? 'venda selecionada' : 'vendas selecionadas'}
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
                <th className="py-3 pr-4 font-medium">Venda</th>
                <th className="py-3 pr-4 font-medium">Cliente</th>
                <th className="py-3 pr-4 font-medium">Itens</th>
                <th className="py-3 pr-4 font-medium">Total</th>
                <th className="py-3 pr-4 font-medium">Pagamento</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 pr-4 font-medium">Operador</th>
                <th className="py-3 pr-4 font-medium">Data / Hora</th>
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
                  <td className="py-3 pr-4 font-mono text-xs text-muted">#{row.id.padStart(5, '0')}</td>
                  <td className="py-3 pr-4 font-medium text-heading">{row.cliente}</td>
                  <td className="py-3 pr-4 text-center">{row.itens}</td>
                  <td className="py-3 pr-4 font-semibold text-heading">R$ {row.total}</td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${pagamentoClass(row.pagamento)}`}>
                      {row.pagamento}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass(row.status)}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-muted">{row.operador}</td>
                  <td className="py-3 pr-4 text-muted">{row.data}</td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center justify-end gap-1">
                      <button className="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                        <IconBase name="eye" size={16} />
                      </button>
                      <button className="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                        <IconBase name="download" size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={10} className="py-8 text-center text-sm text-muted">Nenhuma venda encontrada.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardComponent>
    </div>
  )
}
