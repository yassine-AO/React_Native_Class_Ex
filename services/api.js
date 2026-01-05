const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

/**
 * TP7: Simple REST client used to fetch tasks from a public placeholder API.
 * Replace with the real backend endpoint if required.
 */
export const fetchRemoteTasks = async () => {
  const response = await fetch(`${API_BASE_URL}/todos?_limit=10`);

  if (!response.ok) {
    throw new Error('Failed to fetch remote tasks');
  }

  const data = await response.json();

  return data.map((item) => ({
    id: String(item.id),
    title: item.title,
    completed: item.completed,
  }));
};
