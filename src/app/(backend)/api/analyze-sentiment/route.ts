import { NextResponse } from "next/server";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "@/app/firebase";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { id, email, title, description, feedback } = await req.json();
    const docRef = doc(db, "retrospectives", id);
    const snap = await getDoc(docRef);
    if (!snap.exists())
      return NextResponse.json({ error: "Not found" }, { status: 404 });

    const participants = snap.data().participants;
    const index = participants.findIndex((p: any) => p.email === email);
    if (index === -1)
      return NextResponse.json(
        { error: "Participant not found" },
        { status: 404 }
      );

    const prompt = `Analyze the sentiment of the following feedback in the context of an Agile retrospective. The retrospective is titled "${title}" and described as "${description}". The feedback is: "${feedback}". Classify the sentiment as positive, negative, or neutral. Respond with only one word: positive, negative, or neutral.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 1,
      temperature: 0,
    });

    const sentiment = completion.choices[0].message.content
      .trim()
      .toLowerCase();

    if (!["positive", "negative", "neutral"].includes(sentiment)) {
      console.error("Unexpected sentiment response:", sentiment);
      return NextResponse.json(
        { error: "Invalid sentiment response" },
        { status: 500 }
      );
    }

    participants[index].sentiment = sentiment;

    await updateDoc(docRef, { participants });

    return NextResponse.json({ sentiment }, { status: 200 });
  } catch (err) {
    console.error("Sentiment API error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
