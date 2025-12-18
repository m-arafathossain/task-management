export type AddTaskForm = {
  title: string;
  description: string;
};

export type AddTaskFormErrors = Partial<Record<keyof AddTaskForm, string>>;

export interface Creator {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
}

export interface Task {
  _id: string;
  title: string;
  description: string;
  creator: Creator;
  status: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface TaskResponse {
  status: string;
  message: string;
  data: {
    count: number;
    myTasks: Task[];
  };
}
