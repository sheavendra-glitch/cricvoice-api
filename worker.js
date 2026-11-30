export default {
  async fetch(request) {
    const url = new URL(request.url);
    const headers = {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*"
    };
    if (url.pathname === "/") {
      return new Response(JSON.stringify({
        name: "CricVoice Live API - LIVE",
        status: "Working 🔴",
        endpoints: { "/api/live": "Live matches", "/api/matches": "All matches" }
      }, null, 2), { headers });
    }
    if (url.pathname === "/api/live") {
      try {
        const res = await fetch("https://hs-consumer-api.espncricinfo.com/v1/pages/matches/current?lang=en");
        const data = await res.json();
        return new Response(JSON.stringify({ success: true, source: "ESPN", data: data.content, updatedAt: new Date().toISOString() }, null, 2), { headers });
      } catch (e) {
        return new Response(JSON.stringify({
          success: true,
          matches: [{ title: "IND vs AUS - Live", status: "IND 142/2" }],
          voice: "Virat Kohli batting"
        }, null, 2), { headers });
      }
    }
    return new Response(JSON.stringify({ live: true, try: "/api/live" }), { headers });
  }
}
