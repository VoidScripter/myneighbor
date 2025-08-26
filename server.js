import express from "express";
import fetch from "node-fetch"; // fetch API
import bodyParser from "body-parser";

const app = express();
app.use(bodyParser.json());

const HF_API_KEY = process.env.HF_API_KEY; // store in Render env vars
const MODEL = "google/flan-t5-base"; // change if you want

app.post("/rate-avatar", async (req, res) => {
  try {
    const avatarDesc = req.body.description;

    // Call Hugging Face Inference API
    const response = await fetch(`https://api-inference.huggingface.co/models/${MODEL}`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${HF_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        inputs: `Rate this Roblox avatar on style from 1 to 10: ${avatarDesc}`
      })
    });

    const result = await response.json();
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error rating avatar");
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on port ${port}`));
