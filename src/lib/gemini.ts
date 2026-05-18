export const chatWithAI = async (message: string, history: any[]) => {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, history }),
  });
  if (!response.ok) throw new Error('AI Chat failed');
  return await response.json();
};

export const getWellnessRecommendations = async (userContext: any) => {
  const response = await fetch('/api/recommendations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userContext }),
  });
  if (!response.ok) throw new Error('Recommendations failed');
  return await response.json();
};
