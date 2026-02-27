export default {
  async fetch(request) {
    const url = request.url;
    const headers = [...request.headers.entries()]
      .map(([k, v]) => `${k}: ${v}`)
      .join(" ");
    const body = request.method !== "GET" 
      ? await request.text().catch(() => "") 
      : "";

    const everything = (url + headers + body).toLowerCase();

    if (!everything.includes("roblox")) {
      return new Response("Not Found", {
        status: 404,
        headers: { "Content-Type": "text/plain" }
      });
    }

    // ВОТ СЮДА — твой скрипт как текст
    const myScript = `
-- твой lua/python/whatever скрипт тут
print("hello")
`;

    return new Response(myScript, {
      status: 200,
      headers: { "Content-Type": "text/plain" }
    });
  }
};
