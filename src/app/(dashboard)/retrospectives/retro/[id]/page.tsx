"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/app/firebase";
import {
  ArrowLeftIcon,
  RefreshCcwIcon,
  UsersIcon,
  FileTextIcon,
  CalendarIcon,
  UserIcon,
} from "lucide-react";

export default function RetrospectiveDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [data, setData] = useState<any>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const getRetro = async () => {
    setIsRefreshing(true);
    const docRef = doc(db, "retrospectives", id as string);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      setData({ id: docSnap.id, ...docSnap.data() });
    }
    setIsRefreshing(false);
  };

  useEffect(() => {
    getRetro();
  }, [id]);

  const getStatusColor = (stage: string) => {
    switch (stage) {
      case "Pending":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Completed":
        return "bg-green-100 text-green-800 border-green-200";
      case "In Progress":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return "bg-green-100 text-green-800";
      case "negative":
        return "bg-red-100 text-red-800";
      case "neutral":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getActionColor = (action: string) => {
    switch (action) {
      case "start":
        return "bg-green-50 border-green-200";
      case "continue":
        return "bg-blue-50 border-blue-200";
      case "stop":
        return "bg-red-50 border-red-200";
      default:
        return "bg-gray-50 border-gray-200";
    }
  };

  const truncateText = (text: string, maxLength: number) => {
    if (!text) return "";
    return text.length > maxLength
      ? `${text.substring(0, maxLength - 3)}...`
      : text;
  };

  if (!data) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <>
      <div className="flex w-full max-md:flex-wrap items-center mb-8 gap-4">
        <button
          onClick={() => router.back()}
          className="flex items-center cursor-pointer gap-2 text-blue-600 hover:text-blue-800 transition-colors shrink-0"
        >
          <ArrowLeftIcon size={20} />
          <span className="font-medium">Back</span>
        </button>

        <h1 className="text-3xl font-bold text-gray-800 text-center mx-auto">
          Retrospective Details
        </h1>

        <button
          onClick={getRetro}
          disabled={isRefreshing}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg shrink-0 ${
            isRefreshing
              ? "bg-gray-300 text-slate-800 cursor-not-allowed"
              : "bg-blue-200 cursor-pointer text-blue-600 hover:bg-blue-300"
          } transition-colors`}
        >
          <RefreshCcwIcon
            size={18}
            className={isRefreshing ? "animate-spin" : ""}
          />
          <span>Refresh</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-md p-4 mb-8 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          <div className="md:col-span-2">
            <h2 className="text-xl font-bold text-gray-800 mb-2">
              {data.title}
            </h2>
            <p className="text-gray-600">
              {truncateText(data.description, data.description.length)}
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <UserIcon className="text-gray-500" size={20} />
              <div>
                <p className="text-sm text-gray-500">Created By</p>
                <p className="font-medium">{data.createdBy}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <CalendarIcon className="text-gray-500" size={20} />
              <div>
                <p className="text-sm text-gray-500">Created At</p>
                <p className="font-medium">{data.createdAt}</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <UsersIcon className="text-gray-500" size={20} />
              <div>
                <p className="text-sm text-gray-500">Participants</p>
                <p className="font-medium">
                  {data.participants?.filter((p: any) => p.submitted).length ||
                    0}
                  /{data.participants?.length || 0}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <FileTextIcon className="text-gray-500" size={20} />
              <div>
                <p className="text-sm text-gray-500">Status</p>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                    data.stage
                  )}`}
                >
                  {data.stage}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {/* Start Section */}
        {data.participants?.some((p: any) => p.action === "start") && (
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="bg-green-600 p-4">
              <h2 className="font-bold text-lg text-white flex items-center gap-2">
                Start
                <span className="bg-green-800 text-xs px-2 py-1 rounded-full">
                  {
                    data.participants.filter((p: any) => p.action === "start")
                      .length
                  }
                </span>
              </h2>
            </div>
            <div className="p-4 space-y-4">
              {data.participants
                .filter((p: any) => p.action === "start")
                .map((p: any, idx: number) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-lg border ${getActionColor(
                      p.action
                    )}`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-semibold">
                          {p.name || "Anonymous"}
                        </h3>
                        <p className="text-sm text-gray-500">{p.email}</p>
                      </div>
                      <span
                        className={`px-2 py-1 text-xs  rounded-full ${getSentimentColor(
                          p.sentiment
                        )}`}
                      >
                        {p.sentiment || "N/A"}
                      </span>
                    </div>

                    <p className="text-gray-700 mb-2">
                      {p.feedback || "No feedback provided"}
                    </p>

                    <div className="flex justify-between items-center text-sm">
                      <div className="flex items-center gap-1">
                        <span className="font-medium">Vote:</span>
                        <span className="text-green-700 px-2 py-1 rounded">
                          {p.vote}
                        </span>
                      </div>
                      <span className="text-gray-500 text-xs">
                        {p.submittedAt?.seconds
                          ? new Date(
                              p.submittedAt.seconds * 1000
                            ).toLocaleDateString()
                          : "Not submitted"}
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Continue Section */}
        {data.participants?.some((p: any) => p.action === "continue") && (
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="bg-blue-600 p-4">
              <h2 className="font-bold text-lg text-white flex items-center gap-2">
                Continue
                <span className="bg-blue-800 text-xs px-2 py-1 rounded-full">
                  {
                    data.participants.filter(
                      (p: any) => p.action === "continue"
                    ).length
                  }
                </span>
              </h2>
            </div>
            <div className="p-4 space-y-2">
              {data.participants
                .filter((p: any) => p.action === "continue")
                .map((p: any, idx: number) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-lg border ${getActionColor(
                      p.action
                    )}`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-semibold">
                          {p.name || "Anonymous"}
                        </h3>
                        <p className="text-sm text-gray-500">{p.email}</p>
                      </div>
                      <span
                        className={`px-2 py-1 text-xs rounded-full ${getSentimentColor(
                          p.sentiment
                        )}`}
                      >
                        {p.sentiment || "N/A"}
                      </span>
                    </div>

                    <p className="text-gray-700 mb-2">
                      {p.feedback || "No feedback provided"}
                    </p>

                    <div className="flex justify-between items-center text-sm">
                      <div className="flex items-center gap-1">
                        <span className="font-medium">Vote:</span>
                        <span className="text-blue-700 px-2 py-1 rounded">
                          {p.vote}
                        </span>
                      </div>
                      <span className="text-gray-500 text-xs">
                        {p.submittedAt?.seconds
                          ? new Date(
                              p.submittedAt.seconds * 1000
                            ).toLocaleDateString()
                          : "Not submitted"}
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Stop Section */}
        {data.participants?.some((p: any) => p.action === "stop") && (
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="bg-red-600 p-4">
              <h2 className="font-bold text-lg text-white flex items-center gap-2">
                Stop
                <span className="bg-red-800 text-xs px-2 py-1 rounded-full">
                  {
                    data.participants.filter((p: any) => p.action === "stop")
                      .length
                  }
                </span>
              </h2>
            </div>
            <div className="p-4 space-y-4">
              {data.participants
                .filter((p: any) => p.action === "stop")
                .map((p: any, idx: number) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-lg border ${getActionColor(
                      p.action
                    )}`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-semibold">
                          {p.name || "Anonymous"}
                        </h3>
                        <p className="text-sm text-gray-500">{p.email}</p>
                      </div>
                      <span
                        className={`px-2 py-1 text-xs rounded-full ${getSentimentColor(
                          p.sentiment
                        )}`}
                      >
                        {p.sentiment || "N/A"}
                      </span>
                    </div>

                    <p className="text-gray-700 mb-2">
                      {p.feedback || "No feedback provided"}
                    </p>

                    <div className="flex justify-between items-center text-sm">
                      <div className="flex items-center gap-1">
                        <span className="font-medium">Vote:</span>
                        <span className="text-red-700 px-2 py-1 rounded">
                          {p.vote}
                        </span>
                      </div>
                      <span className="text-gray-500 text-xs">
                        {p.submittedAt?.seconds
                          ? new Date(
                              p.submittedAt.seconds * 1000
                            ).toLocaleDateString()
                          : "Not submitted"}
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Not Submitted Section */}
        {data.participants?.some((p: any) => !p.submitted) && (
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="bg-gray-600 p-4">
              <h2 className="font-bold text-lg text-white flex items-center gap-2">
                Not Submitted
                <span className="bg-gray-800 text-xs px-2 py-1 rounded-full">
                  {data.participants.filter((p: any) => !p.submitted).length}
                </span>
              </h2>
            </div>
            <div className="p-4 space-y-4">
              {data.participants
                .filter((p: any) => !p.submitted)
                .map((p: any, idx: number) => (
                  <div
                    key={idx}
                    className="p-4 rounded-lg border border-gray-200 bg-gray-50"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold">
                          {p.name || "Anonymous"}
                        </h3>
                        <p className="text-sm text-gray-500">{p.email}</p>
                      </div>
                      <span className="bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded-full">
                        Pending
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
