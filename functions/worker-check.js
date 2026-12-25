export async function onRequestGet(context) {
  const response = await context.env.GEOQUIZ_WORKER.fetch(
    "https://geoquiz.shymap.workers.dev/"
  );

  return Response.json({
    connected: response.ok,
    status: response.status
  });
}
