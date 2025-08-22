"use client";

import { ThumbsUp, ThumbsDown } from "lucide-react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { auth } from "@/app/firebase";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function RetrospectiveDetail() {
  const router = useRouter();
  const { id: retrospectiveId } = useParams();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const title = searchParams.get("title");
  const description = searchParams.get("description");
  const createdBy = searchParams.get("createdBy");
  const createdAt = searchParams.get("createdAt");
  const email = searchParams.get("email");
  const name =
    auth.currentUser?.displayName || searchParams.get("name") || email;

  const [action, setAction] = useState("start");
  const [vote, setVote] = useState<"yes" | "no" | null>(null);
  const [feedback, setFeedback] = useState("");
  const [alreadySubmitted, setAlreadySubmitted] = useState(false);

  useEffect(() => {
    const checkSubmission = async () => {
      try {
        const res = await fetch(
          `/api/check-submission?id=${retrospectiveId}&email=${email}`
        );
        const result = await res.json();
        if (result?.submitted) {
          setAlreadySubmitted(true);
          toast.info(
            "You have already submitted feedback for this retrospective."
          );
        }
      } catch (err) {
        toast.error("Failed to check submission status");
        console.error("Check failed", err);
      }
    };

    if (email && retrospectiveId) {
      checkSubmission();
    }
  }, [email, retrospectiveId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedback.trim()) return toast.error("Feedback is required");
    if (!vote) return toast.error("Please vote 👍 or 👎");

    try {
      setLoading(true);
      const res = await fetch("/api/submit-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: retrospectiveId,
          email,
          name,
          action,
          feedback,
          vote,
        }),
      });

      const result = await res.json();
      if (res.ok) {
        setLoading(false);
        toast.success(result.message);
        toast.success("Thank you for your feedback!");
        setAlreadySubmitted(true);
      } else {
        setLoading(false);
        toast.error(result.error || "Submission failed");
      }
    } catch (error) {
      setLoading(false);
      console.error("Submit error:", error);
      toast.error("Something went wrong");
    }
  };

  return (
    <div>
      <h1 className="text-2xl flex gap-2 items-center font-bold mb-6">
        Retrospective # {retrospectiveId}
      </h1>

      {alreadySubmitted ? (
        <div className="bg-green-50 text-green-700 border border-green-200 rounded p-4">
          ✅ Your feedback has been submitted.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
          <div className="flex flex-col gap-1">
            <div className="bg-white rounded p-5 flex flex-col">
              <h1 className="text-[25px] font-extrabold">
                Retrospective Details:
              </h1>
              <h1>
                <strong>Title:</strong> {title}
              </h1>
              <p>
                <strong>Description:</strong> {description}
              </p>
              <p>
                <strong>Created By:</strong> {createdBy}
              </p>
              <p>
                <strong>Created At:</strong> {createdAt}
              </p>
            </div>
            <p className="text-orange-500 font-medium">
              Warning:{" "}
              <span className="text-black font-normal text-[14px]">
                Feedback can only be submitted once.
              </span>
            </p>
          </div>

          <div>
            <label className="font-medium text-sm block mb-1">
              Select Action
            </label>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className={`w-[180px] text-sm capitalize ${
                    action === "start"
                      ? "text-green-600 border-green-300 hover:text-green-600 hover:bg-green-50"
                      : action === "stop"
                      ? "text-red-600 hover:text-red-600 border-red-300 hover:bg-red-50"
                      : "text-blue-600 hover:text-blue-600 border-blue-300 hover:bg-blue-50"
                  }`}
                >
                  {action}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-[180px]">
                <DropdownMenuItem
                  onSelect={() => setAction("start")}
                  className="text-green-600 hover:!text-green-600"
                >
                  Start
                </DropdownMenuItem>
                <DropdownMenuItem
                  onSelect={() => setAction("stop")}
                  className="text-red-600 hover:!text-red-600"
                >
                  Stop
                </DropdownMenuItem>
                <DropdownMenuItem
                  onSelect={() => setAction("continue")}
                  className="text-blue-600 hover:!text-blue-600"
                >
                  Continue
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div>
            <label className="font-medium text-sm block mb-1">
              Your Feedback
            </label>
            <textarea
              rows={4}
              placeholder="Write your feedback..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              className="w-full resize-none border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="flex items-center gap-4">
            <label className="font-medium text-sm">Your Vote:</label>
            <ThumbsUp
              className={`h-6 w-6 cursor-pointer ${
                vote === "yes" ? "text-green-600" : "text-gray-400"
              }`}
              onClick={() => setVote("yes")}
            />
            <ThumbsDown
              className={`h-6 w-6 cursor-pointer ${
                vote === "no" ? "text-red-600" : "text-gray-400"
              }`}
              onClick={() => setVote("no")}
            />
          </div>

          <button
            disabled={loading}
            type="submit"
            className="bg-primary px-4 rounded py-2 disabled:cursor-not-allowed cursor-pointer text-white"
          >
            {loading ? (
              <div className="flex justify-center items-center gap-2">
                <LoadingSpinner /> Submitting...
              </div>
            ) : (
              "Submit Feedback"
            )}
          </button>
        </form>
      )}
    </div>
  );
}
