'use client';

import { TrendingUp, Users, Lightbulb, Rocket, CheckCircle2 } from 'lucide-react';

export default function ChampionHub() {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-8 md:p-12">
        <div className="relative z-10">
          <div className="mb-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
              CATALYST · AI LEVEL 3
            </span>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
              RANK #7
            </span>
          </div>
          
          <h1 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
            Hi Ana, your team is on fire.
          </h1>
          
          <p className="mb-6 max-w-2xl text-gray-600">
            Finance Function Champion • EMEA • GBS Barcelona. Keep facilitating, surfacing use cases, 
            and turning learning into measurable value.
          </p>

          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-emerald-600">2480 / 3000 pts</div>
              <div className="text-sm text-gray-600">to Architect</div>
            </div>
            <button className="rounded-full bg-emerald-600 px-6 py-3 font-medium text-white transition hover:bg-emerald-700">
              + Post idea or use case
            </button>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-white/50">
            <div className="h-full w-[83%] rounded-full bg-emerald-500"></div>
          </div>
        </div>

        {/* Transformation Journey Card */}
        <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="mb-4 font-semibold text-gray-900">Transformation Journey</h3>
          <div className="space-y-3">
            {[
              { stage: 'Lean', count: '4 trainings facilitated', color: 'bg-blue-500' },
              { stage: 'Ideate', count: '14 bold ideas', color: 'bg-yellow-500' },
              { stage: 'Experiment', count: '5 sprints in motion', color: 'bg-purple-500' },
              { stage: 'Build', count: '3 MVPs in build', color: 'bg-orange-500' },
              { stage: 'Scale', count: '1 scaling org-wide', color: 'bg-green-500' },
            ].map((item) => (
              <div key={item.stage} className="flex items-center gap-3">
                <div className={`h-2 w-2 rounded-full ${item.color}`}></div>
                <div className="flex-1">
                  <span className="font-medium text-gray-900">{item.stage}</span>
                  <span className="ml-2 text-sm text-gray-600">{item.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Overview Cards */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">Overview</h2>
          <span className="text-sm text-gray-500">Updated 2 min ago</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { label: 'AI LEVEL', value: 'Catalyst', sub: 'Level 3 of 5', icon: TrendingUp, progress: 60 },
            { label: 'BOLD IDEAS', value: '14', sub: '4 in review', icon: Lightbulb },
            { label: 'USE CASES', value: '9', sub: '3 validated', icon: CheckCircle2 },
            { label: 'INNOVATION SPRINTS', value: '5', sub: '2 active', icon: Rocket },
            { label: 'MVPS LIVE', value: '3', sub: '1 scaling', icon: Users },
          ].map((card) => (
            <div key={card.label} className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-medium text-gray-500">{card.label}</span>
                <card.icon className="h-4 w-4 text-gray-400" />
              </div>
              <div className="mb-1 text-2xl font-bold text-gray-900">{card.value}</div>
              <div className="text-sm text-gray-600">{card.sub}</div>
              {card.progress && (
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-gray-100">
                  <div className="h-full bg-emerald-500" style={{ width: `${card.progress}%` }}></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
