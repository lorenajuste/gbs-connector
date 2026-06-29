'use client';

import { useState } from 'react';
import ChampionHub from '@/components/ChampionHub';
import Missions from '@/components/Missions';
import LeaderboardHero from '@/components/LeaderboardHero';
import DepartmentTable from '@/components/DepartmentTable';

export default function Home() {
  const [activeView, setActiveView] = useState<'hub' | 'leaderboard'>('hub');
  const [activeTab, setActiveTab] = useState<'missions' | 'ideas' | 'leaderboard'>('missions');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500">
                <span className="text-lg font-bold text-white">G</span>
              </div>
              <div>
                <h1 className="text-lg font-semibold text-gray-900">GBS Transformation Connector</h1>
                <p className="text-xs text-gray-500">
                  {activeView === 'hub' ? 'Champion Hub' : 'Leaderboard - 2030 Objectives'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveView('hub')}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                  activeView === 'hub'
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Champion Hub
              </button>
              <button
                onClick={() => setActiveView('leaderboard')}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                  activeView === 'leaderboard'
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Leaderboard
              </button>

              <div className="ml-4 flex items-center gap-3">
                <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1">
                  <span className="text-xs font-medium text-emerald-700">12 day streak</span>
                  <span className="text-lg">🔥</span>
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-200 text-sm font-semibold text-gray-700">
                  AM
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {activeView === 'hub' ? (
          <>
            <ChampionHub />

            {/* Tabs */}
            <div className="mt-8 border-b border-gray-200">
              <nav className="-mb-px flex gap-8">
                {[
                  { id: 'missions', label: 'Missions' },
                  { id: 'ideas', label: 'Ideas & Use Cases' },
                  { id: 'leaderboard', label: 'Leaderboard' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`border-b-2 px-1 py-4 text-sm font-medium transition ${
                      activeTab === tab.id
                        ? 'border-emerald-500 text-emerald-600'
                        : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Tab Content */}
            <div className="mt-8">
              {activeTab === 'missions' && <Missions />}
              {activeTab === 'ideas' && (
                <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
                  <p className="text-gray-500">Ideas & Use Cases view coming soon...</p>
                </div>
              )}
              {activeTab === 'leaderboard' && (
                <>
                  <LeaderboardHero />
                  <div className="mt-8">
                    <DepartmentTable />
                  </div>
                </>
              )}
            </div>
          </>
        ) : (
          <>
            <LeaderboardHero />
            <div className="mt-8">
              <DepartmentTable />
            </div>
          </>
        )}
      </main>
    </div>
  );
}
