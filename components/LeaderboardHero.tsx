'use client';

import { TrendingUp, Target, DollarSign } from 'lucide-react';

export default function LeaderboardHero() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-8 md:p-12">
      <div className="relative z-10">
        <div className="mb-4 flex flex-wrap gap-2">
          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
            GBS · OBJECTIVE 2030
          </span>
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
            Q2 · FY26 UPDATE
          </span>
        </div>

        <h1 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
          Where every department stands on the road to 2030.
        </h1>

        <p className="mb-8 max-w-3xl text-gray-600">
          Champion-led transformation is tracked against three north-star outcomes — Sales, Margin and Cash Flow. 
          Below: the live ranking of 32 GBS departments and their contribution to each goal.
        </p>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: TrendingUp,
              title: 'SALES UPLIFT',
              value: '64%',
              target: 'of +€1.2B by 2030',
              description: 'Revenue enabled by GBS-led transformation initiatives',
              change: '+4.2 PTS QOQ',
              color: 'emerald',
            },
            {
              icon: Target,
              title: 'MARGIN EXPANSION',
              value: '48%',
              target: 'of +320 bps by 2030',
              description: 'Operating margin improvement from automation & AI',
              change: '+1.8 PTS QOQ',
              color: 'blue',
            },
            {
              icon: DollarSign,
              title: 'CASH FLOW RELEASED',
              value: '71%',
              target: 'of €680M by 2030',
              description: 'Working capital freed via process re-engineering',
              change: '+5.6 PTS QOQ',
              color: 'purple',
            },
          ].map((metric) => (
            <div key={metric.title} className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-3 flex items-center justify-between">
                <metric.icon className={`h-5 w-5 text-${metric.color}-600`} />
                <span className="text-xs font-medium text-emerald-600">{metric.change}</span>
              </div>
              <h3 className="mb-2 text-xs font-medium text-gray-500">{metric.title}</h3>
              <div className="mb-1 text-3xl font-bold text-gray-900">{metric.value}</div>
              <div className="mb-3 text-sm text-gray-600">{metric.target}</div>
              <div className={`mb-2 h-2 overflow-hidden rounded-full bg-gray-100`}>
                <div
                  className={`h-full rounded-full bg-${metric.color}-500`}
                  style={{ width: metric.value }}
                ></div>
              </div>
              <p className="text-xs text-gray-600">{metric.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
