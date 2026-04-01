export default async function handler(req, res) {
  const { team1, team2, score1, score2, key } = req.query;

  // simple security
  if (key !== "123") {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const payload = {
    team1,
    team2,
    score1: Number(score1),
    score2: Number(score2)
  };

  const response = await fetch(
    process.env.SUPABASE_URL + "/rest/v1/matches?select=*",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: process.env.SUPABASE_KEY,
        Authorization: "Bearer " + process.env.SUPABASE_KEY
      },
      body: JSON.stringify(payload)
    }
  );

  const data = await response.json();

  res.status(200).json({ success: true, data });
}
