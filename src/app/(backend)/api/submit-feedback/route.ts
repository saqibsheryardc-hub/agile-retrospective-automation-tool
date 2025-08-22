import { NextResponse } from "next/server";
import { db } from "@/app/firebase";
import { doc, getDoc, updateDoc, Timestamp } from "firebase/firestore";

interface Body {
  id: string;
  email: string;
  name: string;
  action: "start" | "stop" | "continue";
  feedback: string;
  vote: "yes" | "no";
}

export async function POST(req: Request) {
  const body: Body = await req.json();
  const { id, email, name, action, feedback, vote } = body;

  console.log("Received feedback submission:", {
    id,
    email,
    name,
    action,
    feedback,
    vote,
  });

  const docRef = doc(db, "retrospectives", id);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    return NextResponse.json(
      { error: "Retrospective not found" },
      { status: 404 }
    );
  }

  const data = docSnap.data();
  const originalParticipants: any[] = data.participants || [];

  const normalizedParticipants = originalParticipants.map((p) =>
    typeof p === "string" ? { email: p } : p
  );

  if (normalizedParticipants.some((p) => p.email === email && p.submitted)) {
    return NextResponse.json({ message: "Already submitted" }, { status: 200 });
  }

  const updatedParticipants = normalizedParticipants.map((p) =>
    p.email === email
      ? {
          ...p,
          id: Date.now().toString(),
          name,
          submitted: true,
          action,
          feedback,
          vote: vote === "yes" ? "Yes" : "No",
          submittedAt: Timestamp.now(),
        }
      : p
  );
  const allSubmitted = updatedParticipants.every((p) => p.submitted === true);

  await updateDoc(docRef, {
    participants: updatedParticipants,
    ...(allSubmitted && { stage: "Completed" }),
  });
  await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/analyze-sentiment`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      id,
      email,
      title: data.title,
      description: data.description,
      feedback,
    }),
  });

  return NextResponse.json({ message: "Feedback recorded" }, { status: 200 });
}
