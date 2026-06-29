export interface Mission {
  id: number;
  stage: string;
  stageColor: string;
  due: string;
  title: string;
  progress: number;
  points: number;
  done: boolean;
}

export const missions: Mission[] = [
  {
    id: 1,
    stage: 'LEAN',
    stageColor: 'bg-blue-100 text-blue-700',
    due: 'Due Today',
    title: 'Run Copilot kickoff with your team',
    progress: 70,
    points: 150,
    done: false,
  },
  {
    id: 2,
    stage: 'IDEATE',
    stageColor: 'bg-yellow-100 text-yellow-700',
    due: 'Due in 2 days',
    title: 'Submit 1 bold idea to the pipeline',
    progress: 45,
    points: 200,
    done: false,
  },
  {
    id: 3,
    stage: 'EXPERIMENT',
    stageColor: 'bg-purple-100 text-purple-700',
    due: 'Due This Week',
    title: 'Validate use case with business sponsor',
    progress: 25,
    points: 300,
    done: false,
  },
  {
    id: 4,
    stage: 'LEAN',
    stageColor: 'bg-blue-100 text-blue-700',
    due: 'Done',
    title: 'Facilitate MGA hands-on session',
    progress: 100,
    points: 250,
    done: true,
  },
];
