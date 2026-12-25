export async function onRequestGet(context) {
  try {
    const response = await context.env.GEOQUIZ_WORKER.fetch(
      "https://geoquiz.shymap.workers.dev/"
    );

    if (response.ok) {
      const headers = new Headers(response.headers);
      headers.set("X-GeoQuiz-Backend", "worker");

      return new Response(response.body, {
        status: response.status,
        headers
      });
    }
  } catch (error) {
    console.error(error);
  }

  return context.next();
}
