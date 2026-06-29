'use client';

import { missions } from '@/data/missions';
import { CheckCircle2, Clock, Euro, TrendingUp } from 'lucide-react';

export default function Missions() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Missions List */}
      <div className="lg:col-span-2">
        <div className="space-y-4">
          {missions.map((mission) => (
            <div
              key={mission.id}
              className="group rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="mb-3 flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className={`rounded-lg px-3 py-1 text-xs font-medium ${mission.stageColor}`}>
                    {mission.stage}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-gray-500">
                    <Clock className="h-3.5 w-3.5" />
                    {mission.due}
                  </span>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
                  +{mission.points} pts
                </span>
              </div>

              <h3 className="mb-3 text-lg font-semibold text-gray-900">{mission.title}</h3>

              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="text-gray-600">Progress</span>
                <span className="font-medium text-gray-900">{mission.progress}%</span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                <div
                  className={`h-full rounded-full transition-all ${
                    mission.done ? 'bg-emerald-500' : 'bg-blue-500'
                  }`}
                  style={{ width: `${mission.progress}%` }}
                ></div>
              </div>

              {mission.done && (
                <div className="mt-3 flex items-center gap-2 text-sm font-medium text-emerald-600">
                  <CheckCircle2 className="h-4 w-4" />
                  Completed
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        {/* Value Delivered */}
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-sm font-medium text-gray-500">Value delivered</h3>
          <div className="mb-2 flex items-baseline gap-2">
            <Euro className="h-5 w-5 text-emerald-600" />
            <span className="text-3xl font-bold text-emerald-600">478k</span>
            <span className="text-sm text-gray-500">YTD</span>
          </div>
          <p className="mb-4 text-sm text-gray-600">Across 3 live MVPs and 2 scaling use cases</p>

          <div className="space-y-3 border-t pt-4">
            {[
              { label: 'Hours saved / month', value: '1,240h' },
              { label: 'Adoption rate', value: '72%' },
              { label: 'Teams enabled', value: '18' },
            ].map((stat) => (
              <div key={stat.label} className="flex justify-between">
                <span className="text-sm text-gray-600">{stat.label}</span>
                <span className="font-semibold text-gray-900">{stat.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-sm font-medium text-gray-500">Recent activity</h3>
          <div className="space-y-4">
            {[
              { text: 'You earned the Sprint Closer badge', time: '2h ago', points: 200 },
              { text: 'L. Hoffmann moved an idea to MVP', time: '5h ago', points: 300 },
              { text: 'You posted a new use case', time: 'Yesterday', points: 100 },
              { text: 'Team Finance completed Copilot 101', time: 'Yesterday', points: null },
            ].map((activity, i) => (
              <div key={i} className="flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100">
                  <TrendingUp className="h-4 w-4 text-emerald-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">{activity.text}</p>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="text-xs text-gray-500">{activity.time}</span>
                    {activity.points && (
                      <span className="text-xs font-medium text-emerald-600">+{activity.points} pts</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
