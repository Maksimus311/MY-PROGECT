// Mock-данные: задачи, спринты, пользователи
export const tasks = [
  { id: 'AB-1234', title: 'Task 1', subtitle: 'Subtitle 1', author: 'User1', assignee: 'User2', estimatedTime: '6ч', description: 'Description with more than 40 chars...', comments: '', watchers: [], status: 'done' },
  { id: 'CD-5678', title: 'Task 2', subtitle: 'Subtitle 2', author: 'User2', assignee: 'User1', estimatedTime: '1д 2ч', description: 'Another description longer than 40 chars.', comments: 'Comments >40 chars', watchers: ['User3'], status: 'active' },
  
];

export const sprints = [
  { id: 1, name: 'Sprint 1', goal: 'Achieve goal', duration: '2 weeks', startDate: '2023-10-01', endDate: '2023-10-15', remainingTime: '10 days' },
];

export const users = [
  { id: 1, fullName: 'John Doe', position: 'Developer', department: 'Engineering' },
  { id: 2, fullName: 'Jane Smith', position: 'Designer', department: 'Design' },
];
