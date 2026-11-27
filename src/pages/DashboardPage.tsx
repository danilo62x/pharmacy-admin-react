import { usePageTitle } from '@/hooks/usePageTitle'
import StatsCard from '@/components/ui/StatsCard'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

const FATURAMENTO = [
  { label: 'Jan', value: 62, amount: '38.450' },
  { label: 'Fev', value: 71, amount: '44.890' },
  { label: 'Mar', value: 55, amount: '34.120' },
  { label: 'Abr', value: 84, amount: '52.310' },
  { label: 'Mai', value: 90, amount: '56.780' },
  { label: 'Jun', value: 78, amount: '48.230' },
]

const CATEGORIAS = [
  { label: 'Medicamentos', vendas: '4.210', delta: '+12,3%', bg: 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400' },
  { label: 'Dermocosméticos', vendas: '1.840', delta: '+7,8%', bg: 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500' },
  { label: 'Manipulados', vendas: '920', delta: '+18,5%', bg: 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500' },
  { label: 'Higiene & Bebê', vendas: '680', delta: '+4,2%', bg: 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500' },
  { label: 'Genéricos', vendas: '1.210', delta: '-2,1%', bg: 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500' },
]

const VENDAS_RECENTES = [
  { id: 1, cliente: 'Maria Aparecida', initials: 'MA', produto: 'Losartana 50mg (30cp)', valor: '18,90', status: 'Pago', data: 'Hoje, 10:14' },
  { id: 2, cliente: 'João Silva', initials: 'JS', produto: 'Dipirona 500mg (20cp)', valor: '12,50', status: 'Pago', data: 'Hoje, 09:41' },
  { id: 3, cliente: 'Ana Paula Ferreira', initials: 'AF', produto: 'Amoxicilina 500mg (21cp)', valor: '24,80', status: 'Aguardando receita', data: 'Hoje, 08:55' },
  { id: 4, cliente: 'Carlos Henrique', initials: 'CH', produto: 'Insulina Glargina 100UI', valor: '89,90', status: 'Pago', data: 'Ontem, 17:32' },
  { id: 5, cliente: 'Fernanda Lima', initials: 'FL', produto: 'Ritalina 10mg (30cp)', valor: '54,00', status: 'Retido', data: 'Ontem, 15:18' },
]

function statusClass(status: string) {
  if (status === 'Pago') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Aguardando receita') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  if (status === 'Retido') return 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}

export default function DashboardPage() {
  usePageTitle('Dashboard')

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-title-sm font-bold text-heading">Dashboard</h1>
          <p className="mt-1 text-sm text-muted">Visão geral da farmácia nos últimos 30 dias.</p>
        </div>
        <div className="flex items-center gap-2">
          <select className="surface-card h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring">
            <option>Últimos 30 dias</option>
            <option>Últimos 7 dias</option>
            <option>Este mês</option>
            <option>Este ano</option>
          </select>
          <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
            <IconBase name="plus" size={16} /> Nova venda
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard title="Vendas hoje" value="R$ 4.890" icon="shopping-bag" accent="brand" trend="up" trendValue="8,4%" />
        <StatsCard title="Receitas pendentes" value="23" icon="clipboard" accent="warning" trend="up" trendValue="5,2%" />
        <StatsCard title="Itens em estoque crítico" value="7" icon="pill" accent="error" trend="down" trendValue="3,1%" />
        <StatsCard title="Clientes ativos" value="1.842" icon="users" accent="success" trend="up" trendValue="11,6%" />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <CardComponent title="Faturamento mensal" subtitle="Comparativo do semestre" icon="chart" className="xl:col-span-2">
          <div className="space-y-4">
            {FATURAMENTO.map((row) => (
              <div key={row.label} className="flex items-center gap-4">
                <span className="w-12 text-xs font-medium text-muted">{row.label}</span>
                <div className="flex h-3 flex-1 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                  <div className="bg-brand-500 transition-all" style={{ width: `${row.value}%` }} />
                </div>
                <span className="w-20 text-right text-sm font-medium text-heading">R$ {row.amount}</span>
              </div>
            ))}
          </div>
        </CardComponent>

        <CardComponent title="Vendas por categoria" subtitle="Top 5 categorias" icon="tag">
          <ul className="space-y-4">
            {CATEGORIAS.map((cat) => (
              <li key={cat.label} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold ${cat.bg}`}>
                    {cat.label.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-heading">{cat.label}</p>
                    <p className="text-xs text-muted">{cat.vendas} unidades</p>
                  </div>
                </div>
                <span className={`text-xs font-semibold ${cat.delta.startsWith('-') ? 'text-error-500' : 'text-success-600'}`}>
                  {cat.delta}
                </span>
              </li>
            ))}
          </ul>
        </CardComponent>
      </div>

      <CardComponent title="Vendas recentes" subtitle="Últimas dispensações registradas" icon="shopping-bag">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-themed text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="py-3 pr-4 font-medium">Cliente</th>
                <th className="py-3 pr-4 font-medium">Produto</th>
                <th className="py-3 pr-4 font-medium">Valor</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 pr-4 font-medium">Data</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-themed">
              {VENDAS_RECENTES.map((row) => (
                <tr key={row.id} className="text-body">
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                        {row.initials}
                      </span>
                      <span className="text-heading">{row.cliente}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4 max-w-[180px] truncate">{row.produto}</td>
                  <td className="py-3 pr-4 font-medium text-heading">R$ {row.valor}</td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass(row.status)}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-muted">{row.data}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardComponent>
    </div>
  )
}
