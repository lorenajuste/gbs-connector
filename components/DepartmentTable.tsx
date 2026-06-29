'use client';

import { departments } from '@/data/departments';
import { Search, TrendingUp, TrendingDown, Trophy } from 'lucide-react';

export default function DepartmentTable() {
  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case 'diamond':
        return 'bg-blue-100 text-blue-700';
      case 'platinum':
        return 'bg-purple-100 text-purple-700';
      case 'gold':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {[
          { label: 'DEPARTMENTS', value: '32', color: 'text-blue-600' },
          { label: 'ACTIVE CHAMPIONS', value: '343', color: 'text-emerald-600' },
          { label: 'TOTAL POINTS YTD', value: '347,280', color: 'text-purple-600' },
          { label: 'AVG SALES PROGRESS', value: '44%', color: 'text-orange-600' },
          { label: 'AVG MARGIN PROGRESS', value: '51%', color: 'text-pink-600' },
        ].map((stat) => (
          <div key={stat.label} className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-2 text-xs font-medium text-gray-500">{stat.label}</div>
            <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-4">
          <Trophy className="h-6 w-6 text-yellow-500" />
          <h2 className="text-xl font-semibold text-gray-900">Department leaderboard</h2>
        </div>

        <div className="mb-4 flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search department..."
              className="w-full rounded-lg border border-gray-200 py-2 pl-10 pr-4 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>
          <div className="flex gap-2">
            {['All', 'EMEA', 'LATAM', 'NA', 'APAC', 'Global'].map((region) => (
              <button
                key={region}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  region === 'All'
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {region}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 text-left text-xs font-medium text-gray-500">
                <th className="pb-3">RANK</th>
                <th className="pb-3">DEPARTMENT</th>
                <th className="pb-3">REGION</th>
                <th className="pb-3">CHAMPIONS</th>
                <th className="pb-3">2030 PROGRESS - SALES / MARGIN / CASH</th>
                <th className="pb-3 text-right">POINTS</th>
                <th className="pb-3 text-right">TREND</th>
              </tr>
            </thead>
            <tbody>
              {departments.map((dept) => (
                <tr key={dept.rank} className="border-b border-gray-100 transition hover:bg-gray-50">
                  <td className="py-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 font-semibold text-gray-700">
                      {dept.rank}
                    </div>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <span className="font-medium text-gray-900">{dept.name}</span>
                      <span className={`rounded-full px-2 py-1 text-xs font-medium uppercase ${getBadgeColor(dept.badge)}`}>
                        {dept.badge}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 text-sm text-gray-600">{dept.region}</td>
                  <td className="py-4 text-sm font-medium text-gray-900">{dept.champions}</td>
                  <td className="py-4">
                    <div className="flex gap-2">
                      {[
                        { label: 'SALES', value: dept.sales, color: 'emerald' },
                        { label: 'MARGIN', value: dept.margin, color: 'blue' },
                        { label: 'CASH', value: dept.cash, color: 'purple' },
                      ].map((progress) => (
                        <div key={progress.label} className="flex-1">
                          <div className="mb-1 flex items-center justify-between text-xs">
                            <span className="text-gray-500">{progress.label}</span>
                            <span className="font-medium text-gray-900">{progress.value}%</span>
                          </div>
                          <div className="h-1.5 overflow-hidden rounded-full bg-gray-100">
                            <div
                              className={`h-full rounded-full bg-${progress.color}-500`}
                              style={{ width: `${progress.value}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="py-4 text-right">
                    <div className="font-semibold text-gray-900">{dept.points.toLocaleString()}</div>
                    <div className="text-xs text-gray-500">POINTS</div>
                  </td>
                  <td className="py-4 text-right">
                    <div className={`flex items-center justify-end gap-1 text-sm font-medium ${
                      dept.trend > 0 ? 'text-emerald-600' : 'text-red-600'
                    }`}>
                      {dept.trend > 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                      {dept.trend > 0 ? '+' : ''}{dept.trend}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
