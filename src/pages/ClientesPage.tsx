import { useMemo, useState } from 'react'
import { usePageTitle } from '@/hooks/usePageTitle'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

type Cliente = {
  id: string
  nome: string
  initials: string
  cpf: string
  telefone: string
  email: string
  convenio: string | null
  totalCompras: string
  ultimaCompra: string
  status: 'Ativo' | 'Inativo' | 'Bloqueado'
}

const CLIENTES: Cliente[] = [
  { id: '1', nome: 'Maria Aparecida Costa', initials: 'MA', cpf: '***.***.456-78', telefone: '(11) 98765-4321', email: 'maria.costa@email.com', convenio: 'Unimed', totalCompras: '1.842,50', ultimaCompra: '28/06/2026', status: 'Ativo' },
  { id: '2', nome: 'João Batista Silva', initials: 'JB', cpf: '***.***.123-90', telefone: '(11) 91234-5678', email: 'joao.silva@email.com', convenio: null, totalCompras: '312,80', ultimaCompra: '28/06/2026', status: 'Ativo' },
  { id: '3', nome: 'Fernanda Rocha Lima', initials: 'FR', cpf: '***.***.789-01', telefone: '(21) 99876-5432', email: 'fernanda.rocha@email.com', convenio: 'Bradesco Saúde', totalCompras: '5.210,00', ultimaCompra: '27/06/2026', status: 'Ativo' },
  { id: '4', nome: 'Carlos Alberto Nunes', initials: 'CA', cpf: '***.***.234-56', telefone: '(31) 98123-4567', email: 'carlos.nunes@email.com', convenio: null, totalCompras: '98,70', ultimaCompra: '27/06/2026', status: 'Ativo' },
  { id: '5', nome: 'Patrícia Mendes Alves', initials: 'PM', cpf: '***.***.567-89', telefone: '(11) 97654-3210', email: 'patricia.mendes@email.com', convenio: 'SulAmérica', totalCompras: '780,00', ultimaCompra: '26/06/2026', status: 'Ativo' },
  { id: '6', nome: 'Roberto Fonseca', initials: 'RF', cpf: '***.***.890-12', telefone: '(41) 96543-2109', email: 'roberto.fonseca@email.com', convenio: null, totalCompras: '1.120,40', ultimaCompra: '25/06/2026', status: 'Inativo' },
  { id: '7', nome: 'Luciana Barros Souza', initials: 'LB', cpf: '***.***.345-67', telefone: '(11) 95432-1098', email: 'luciana.barros@email.com', convenio: 'Unimed', totalCompras: '3.450,90', ultimaCompra: '26/06/2026', status: 'Ativo' },
  { id: '8', nome: 'André Luiz Pinto', initials: 'AL', cpf: '***.***.678-90', telefone: '(21) 94321-0987', email: 'andre.pinto@email.com', convenio: null, totalCompras: '220,60', ultimaCompra: '25/06/2026', status: 'Ativo' },
  { id: '9', nome: 'Sônia Almeida Cruz', initials: 'SA', cpf: '***.***.901-23', telefone: '(31) 93210-9876', email: 'sonia.almeida@email.com', convenio: 'Amil', totalCompras: '4.890,00', ultimaCompra: '24/06/2026', status: 'Ativo' },
  { id: '10', nome: 'Marcos Vinícius Reis', initials: 'MV', cpf: '***.***.012-34', telefone: '(11) 92109-8765', email: 'marcos.reis@email.com', convenio: null, totalCompras: '64,20', ultimaCompra: '20/06/2026', status: 'Bloqueado' },
]

function statusClass(status: string) {
  switch (status) {
    case 'Ativo': return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
    case 'Inativo': return 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300'
    case 'Bloqueado': return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
    default: return ''
  }
}

export default function ClientesPage() {
  usePageTitle('Clientes')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selected, setSelected] = useState<string[]>([])

  const filtered = useMemo(
    () =>
      CLIENTES.filter((r) => {
        if (search && !r.nome.toLowerCase().includes(search.toLowerCase()) && !r.cpf.includes(search)) return false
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
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-title-sm font-bold text-heading">Clientes</h1>
          <p className="mt-1 text-sm text-muted">Cadastro de clientes, histórico de compras e convênios.</p>
        </div>
        <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <IconBase name="plus" size={16} /> Novo cliente
        </button>
      </div>

      <CardComponent
        title="Cadastro de clientes"
        subtitle="Pesquise por nome ou CPF e filtre por status"
        icon="users"
        toolbar={
          <div className="flex items-center gap-2">
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <IconBase name="search" size={16} />
              </span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Nome ou CPF..."
                className="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
            >
              <option value="">Todos</option>
              <option value="Ativo">Ativo</option>
              <option value="Inativo">Inativo</option>
              <option value="Bloqueado">Bloqueado</option>
            </select>
          </div>
        }
        footer={
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Mostrando {filtered.length} de {CLIENTES.length} clientes</span>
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
              {selected.length} {selected.length === 1 ? 'cliente selecionado' : 'clientes selecionados'}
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
                <th className="py-3 pr-4 font-medium">Cliente</th>
                <th className="py-3 pr-4 font-medium">CPF</th>
                <th className="py-3 pr-4 font-medium">Contato</th>
                <th className="py-3 pr-4 font-medium">Convênio</th>
                <th className="py-3 pr-4 font-medium">Total compras</th>
                <th className="py-3 pr-4 font-medium">Última compra</th>
                <th className="py-3 pr-4 font-medium">Status</th>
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
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                        {row.initials}
                      </span>
                      <div>
                        <p className="font-medium text-heading">{row.nome}</p>
                        <p className="text-xs text-muted">{row.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 pr-4 font-mono text-xs text-muted">{row.cpf}</td>
                  <td className="py-3 pr-4">{row.telefone}</td>
                  <td className="py-3 pr-4">
                    {row.convenio ? (
                      <span className="inline-flex rounded-full bg-blue-light-50 px-2.5 py-0.5 text-xs font-medium text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-400">
                        {row.convenio}
                      </span>
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                  </td>
                  <td className="py-3 pr-4 font-medium text-heading">R$ {row.totalCompras}</td>
                  <td className="py-3 pr-4 text-muted">{row.ultimaCompra}</td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass(row.status)}`}>
                      {row.status}
                    </span>
                  </td>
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
                  <td colSpan={9} className="py-8 text-center text-sm text-muted">Nenhum cliente encontrado.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardComponent>
    </div>
  )
}
