import { openDatabaseSync } from 'expo-sqlite';

const DB_NAME = 'tp7_tasks.db';
const TABLE_NAME = 'tasks';

let databaseInstance;

const getDb = () => {
  if (!databaseInstance) {
    databaseInstance = openDatabaseSync(DB_NAME);
  }
  return databaseInstance;
};

export const initializeDatabase = () =>
  new Promise((resolve, reject) => {
    const db = getDb();
    db.transaction((tx) => {
      tx.executeSql(
        `CREATE TABLE IF NOT EXISTS ${TABLE_NAME} (
          id TEXT PRIMARY KEY NOT NULL,
          title TEXT NOT NULL,
          completed INTEGER NOT NULL
        );`,
        [],
        () => resolve(true),
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });

export const getCachedTasks = () =>
  new Promise((resolve, reject) => {
    const db = getDb();
    db.transaction((tx) => {
      tx.executeSql(
        `SELECT id, title, completed FROM ${TABLE_NAME};`,
        [],
        (_, { rows }) => {
          const normalized = rows._array.map((item) => ({
            id: item.id,
            title: item.title,
            completed: Boolean(item.completed),
          }));
          resolve(normalized);
        },
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });

export const upsertTasks = (tasks) =>
  new Promise((resolve, reject) => {
    const db = getDb();
    db.transaction((tx) => {
      tasks.forEach((task) => {
        tx.executeSql(
          `INSERT OR REPLACE INTO ${TABLE_NAME} (id, title, completed) VALUES (?, ?, ?);`,
          [task.id, task.title, task.completed ? 1 : 0]
        );
      });
    }, reject, resolve);
  });
