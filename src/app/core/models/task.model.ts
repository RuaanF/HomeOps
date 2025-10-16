export type TaskDomain = 'Personal' | 'Business' | 'Family' | 'Fitness';

export interface Task {
  id: number;
  title: string;
  domain: TaskDomain;
  priority: 'Low' | 'Medium' | 'High';
  dueDate: string;
  status: 'Pending' | 'In Progress' | 'Completed';
}
