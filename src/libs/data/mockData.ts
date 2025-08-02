export type FileType = {
  id: string;
  name: string;
};

export type ProjectType = {
  id: string;
  name: string;
  description: string;
  files: FileType[];
  type: string;
};

export const mockProjects: ProjectType[] = [
  {
    id: 'project-1',
    name: 'AI Chatbot Interface',
    description: 'A React-based interface for chatting with local project files.',
    files: [
      { id: 'file-1', name: 'ChatComponent.tsx' },
      { id: 'file-2', name: 'useChat.ts' },
    ],
    type: 'Web design',
  },
  {
    id: 'project-2',
    name: 'Next.js Portfolio Site',
    description: 'A developer portfolio powered by Next.js and Tailwind.',
    files: [{ id: 'file-1', name: 'HomePage.tsx' }],
    type: 'Web design',
  },
  {
    id: 'project-3',
    name: 'E-commerce Dashboard',
    description: 'Admin panel for order and inventory management.',
    files: [],
    type: 'Dashboard',
  },
  {
    id: 'project-4',
    name: 'Markdown Editor',
    description: 'A web-based markdown writing and previewing tool.',
    files: [
      { id: 'file-1', name: 'Editor.tsx' },
      { id: 'file-2', name: 'Preview.tsx' },
      { id: 'file-3', name: 'markdownUtils.ts' },
    ],
    type: 'Web design',
  },
  {
    id: 'project-5',
    name: 'Fitness Tracker App',
    description: 'Track workouts, meals, and progress over time.',
    files: [],
    type: 'Mobile App',
  },
  {
    id: 'project-6',
    name: 'Online Quiz App',
    description: 'Timed quizzes with multiple choice questions and leaderboard.',
    files: [
      { id: 'file-1', name: 'Question.tsx' },
      { id: 'file-2', name: 'Leaderboard.tsx' },
    ],
    type: 'Web design',
  },
  {
    id: 'project-7',
    name: 'Blog CMS',
    description: 'Simple CMS to write, edit, and publish blog posts.',
    files: [
      { id: 'file-1', name: 'PostEditor.tsx' },
      { id: 'file-2', name: 'PostList.tsx' },
      { id: 'file-3', name: 'Auth.ts' },
      { id: 'file-4', name: 'api.ts' },
    ],
    type: 'Web design',
  },
  {
    id: 'project-8',
    name: 'Weather App',
    description: 'Displays current weather and forecast by location.',
    files: [{ id: 'file-1', name: 'WeatherWidget.tsx' }],
    type: 'Web design',
  },
  {
    id: 'project-9',
    name: 'Kanban Task Board',
    description: 'Drag-and-drop task management app.',
    files: [
      { id: 'file-1', name: 'Board.tsx' },
      { id: 'file-2', name: 'TaskCard.tsx' },
      { id: 'file-3', name: 'DragDropContext.tsx' },
    ],
    type: 'Dashboard',
  },
  {
    id: 'project-10',
    name: 'Event Scheduler',
    description: 'Calendar-based event planning and notification app.',
    files: [
      { id: 'file-1', name: 'Calendar.tsx' },
      { id: 'file-2', name: 'EventForm.tsx' },
    ],
    type: 'Dashboard',
  },
  {
    id: 'project-11',
    name: 'Recipe Manager',
    description: 'Browse, save, and manage cooking recipes.',
    files: [],
    type: 'Web design',
  },
  {
    id: 'project-12',
    name: 'Finance Tracker',
    description: 'Track expenses, income, and savings goals.',
    files: [
      { id: 'file-1', name: 'TransactionList.tsx' },
      { id: 'file-2', name: 'AddTransactionForm.tsx' },
    ],
    type: 'Mobile App',
  },
];
