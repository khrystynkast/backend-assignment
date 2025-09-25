export interface Task {
  taskId: string;
  payload: any;
  attempts: number;
}
