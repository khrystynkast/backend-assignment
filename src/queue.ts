import { Task } from "./types";
import fs from "fs";

const tasksQueue: Task[] = [];
const deadLetterQueue: Task[] = [];

const logToFile = (message: string) => {
  const timestamp = new Date().toISOString();
  fs.appendFileSync("dlq/logs.txt", `[${timestamp}] ${message}\n`);
};

export const enqueue = (task: Task) => {
  tasksQueue.push(task);
  logToFile(`Enqueued task ${task.taskId}`);
};

export const dequeue = (): Task | undefined => {
  return tasksQueue.shift();
};

export const moveToDLQ = (task: Task) => {
  deadLetterQueue.push(task);
  logToFile(`Moved to DLQ: ${JSON.stringify(task)}`);
};

export const getDLQ = () => deadLetterQueue;
