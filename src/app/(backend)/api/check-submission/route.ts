import { db } from "@/app/firebase";
import { NextResponse } from "next/server";
import { doc, getDoc } from "firebase/firestore";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  const email = searchParams.get("email");

  if (!id || !email) {
    return NextResponse.json({ error: "Missing params" }, { status: 400 });
  }

  const docRef = doc(db, "retrospectives", id);
  const snapshot = await getDoc(docRef);

  if (!snapshot.exists()) {
    return NextResponse.json(
      { error: "Retrospective not found" },
      { status: 404 }
    );
  }

  const data = snapshot.data();
  const participant = (data.participants || []).find(
    (p: any) => p.email === email
  );

  if (participant?.submitted) {
    return NextResponse.json({ submitted: true });
  }

  return NextResponse.json({ submitted: false });
}
