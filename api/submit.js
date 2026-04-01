export default async function handler(req, res) {
  try {
    const { team1, team2, score1, score2, key } = req.query;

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
      process.env.SUPABASE_URL + "/rest/v1/matches",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: process.env.SUPABASE_KEY,
          Authorization: "Bearer " + process.env.SUPABASE_KEY,
          Prefer: "return=minimal" // 🔥 KEY FIX
        },
        body: JSON.stringify(payload)
      }
    );

    // ✅ DO NOT try to parse JSON
    return res.status(200).json({
      success: true,
      message: "Match saved"
    });

  } catch (error) {
    return res.status(500).json({
      error: "Crash happened",
      details: error.message
    });
  }
}
