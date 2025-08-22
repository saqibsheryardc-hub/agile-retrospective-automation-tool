"use client";
import CreateNewRetrospectiveModal from "./parts/CreateNewRetrospectiveModel";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { collection, query, where, getDocs } from "firebase/firestore";
import { auth, db } from "@/app/firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import { RefreshCcwIcon } from "lucide-react";
import DeleteRetrospectiveModal from "./parts/DeleteRetrospectiveModal";

export default function Dashboard() {
  const router = useRouter();
  const [user] = useAuthState(auth);
  const [retros, setRetros] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRetros = async () => {
    if (!user) return;
    setLoading(true);
    const creator = user.displayName || user.email;
    const q = query(
      collection(db, "retrospectives"),
      where("createdBy", "==", creator)
    );
    const snapshot = await getDocs(q);
    const results = snapshot.docs.map((doc) => {
      const data = doc.data();
      const participants = data.participants || [];

      const submitted = participants.filter((p) => p.submitted);
      const upvotes = submitted.filter((p) => p.vote === "Yes").length;
      const totalVotes = submitted.length;

      const ratio = totalVotes === 0 ? 0 : upvotes / totalVotes;
      const score = ratio + upvotes * 0.01;

      return {
        id: doc.id,
        ...data,
        _score: score,
      };
    });
    results.sort((a, b) => b._score - a._score);
    setRetros(results);
    setLoading(false);
  };

  useEffect(() => {
    fetchRetros();
  }, [user]);

  return (
    <div>
      <div className="flex justify-between flex-wrap gap-4 items-center mb-6">
        <h1 className="text-3xl font-bold">Retrospectives</h1>
        <div className="flex items-center gap-2">
          <button
            onClick={fetchRetros}
            disabled={loading}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg ${
              loading
                ? "bg-gray-300 cursor-not-allowed text-slate-800"
                : "bg-blue-100 cursor-pointer text-blue-600 hover:bg-blue-200"
            } transition-colors`}
          >
            <RefreshCcwIcon
              size={18}
              className={loading ? "animate-spin" : ""}
            />
            <span>Refresh</span>
          </button>
          <CreateNewRetrospectiveModal onCreated={fetchRetros} />
        </div>
      </div>
      <div>
        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="animate-pulse bg-gray-200 h-[150px] rounded-xl"
              ></div>
            ))}
          </div>
        ) : retros.length === 0 ? (
          <div className="text-gray-500 text-center w-full py-10">
            No retrospectives yet. Create one to get started!
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-4">
            {retros.map((retro) => (
              <div
                key={retro.id}
                className="border flex flex-col hover:shadow-[0_10px_25px_-5px_rgba(0,0,0,0.1)] transition-all duration-500 justify-between w-full rounded-xl p-4 bg-white space-y-2 group hover:border-gray-200"
              >
                <div
                  className="flex justify-between cursor-pointer items-start"
                  onClick={() =>
                    router.push(`/retrospectives/retro/${retro.id}`)
                  }
                >
                  <h2 className="text-xl font-semibold truncate group-hover:text-blue-600 transition-colors">
                    {retro.title.length > 20
                      ? `${retro.title.substring(0, 17)}...`
                      : retro.title}
                  </h2>
                  <span
                    className={`inline-flex w-fit self-start px-2 py-1 text-xs font-medium rounded-full ${
                      retro.stage === "Pending"
                        ? "bg-blue-100 text-blue-700 group-hover:bg-blue-200"
                        : "bg-green-100 text-green-700 group-hover:bg-green-200"
                    } transition-colors`}
                  >
                    {retro.stage.toUpperCase()}
                  </span>
                </div>
                <p className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors">
                  {retro.description}
                </p>
                <div className="flex justify-between items-center">
                  <p className="text-xs text-gray-400 group-hover:text-gray-500 transition-colors">
                    Created: {retro.createdAt}
                  </p>
                  <DeleteRetrospectiveModal
                    id={retro.id}
                    onDeleted={fetchRetros}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
