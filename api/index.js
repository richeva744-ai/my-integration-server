export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { phone, network, amount } = req.body;

  try {
    const response = await fetch("https://api.n1sms.com/api/data/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.N1SMS_API_KEY}`
      },
      body: JSON.stringify({
        phone,
        network,
        amount
      })
    });

    const data = await response.json();

    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: "Server error" });
  }
}
