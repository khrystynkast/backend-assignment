import { dequeue, moveToDLQ } from "./queue";
import { Task } from "./types";
import fs from "fs";

const MAX_RETRIES = 2;

const logToFile = (message: string) => {
  const timestamp = new Date().toISOString();
  fs.appendFileSync("dlq/logs.txt", `[${timestamp}] ${message}\n`);
};


const getBackoffDelay = (attempt: number): number => {
  const base = Math.pow(2, attempt) * 1000;
  const jitter = Math.floor(Math.random() * 500); 
  return base + jitter;
};

export const processTasks = async () => {
  const task = dequeue();
  if (!task) return;

  try {
    logToFile(`Processing task ${task.taskId}, attempt ${task.attempts}`);

    
    if (Math.random() < 0.3) {
      throw new Error("Random failure");
    }

    logToFile(`✅ Completed task ${task.taskId}`);
  } catch (err: any) {
    task.attempts += 1;
    if (task.attempts > MAX_RETRIES) {
      moveToDLQ(task);
    } else {
      const delay = getBackoffDelay(task.attempts);
      logToFile(
        `Retrying task ${task.taskId}, attempt ${task.attempts}, next in ${delay}ms`
      );
      setTimeout(() => {
        processTasks();
      }, delay);
    }
  }
};
