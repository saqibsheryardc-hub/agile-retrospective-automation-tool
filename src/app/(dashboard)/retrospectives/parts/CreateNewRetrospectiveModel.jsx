"use client";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { auth } from "@/app/firebase";
import LoadingSpinner from "@/components/LoadingSpinner";

const schema = z.object({
  title: z.string().min(3, "Title is required"),
  description: z.string().min(5, "Description is required"),
});

const CreateNewRetrospectiveModal = ({ onCreated }) => {
  const [open, setOpen] = useState(false);
  const [participants, setParticipants] = useState([""]);
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      title: "",
      description: "",
    },
  });

  const handleParticipantChange = (index, value) => {
    const updated = [...participants];
    updated[index] = value;
    setParticipants(updated);
  };

  const addParticipant = () => {
    const userEmail = auth.currentUser?.email;
    if (participants.includes(userEmail)) {
      toast.error("You cannot add your own email as a participant");
      return;
    }
    setParticipants([...participants, ""]);
  };

  const onSubmit = async (data) => {
    const userEmail = auth.currentUser?.email;

    const cleanedParticipants = participants
      .map((email) => email.trim())
      .filter((email) => email !== "");

    if (cleanedParticipants.length === 0) {
      toast.error("Add at least one participant email");
      return;
    }

    if (cleanedParticipants.includes(userEmail)) {
      toast.error("You cannot add your own email as a participant");
      return;
    }

    const fullData = {
      ...data,
      participants: cleanedParticipants,
      createdBy:
        auth.currentUser?.displayName || auth.currentUser?.email || "Anonymous",
    };

    try {
      setLoading(true);
      const res = await fetch("/api/create-retrospective", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fullData),
      });

      const result = await res.json();
      if (res.ok) {
        setLoading(false);
        toast.success("Retrospective created and invitations sent!");
        reset();
        setParticipants([""]);
        onCreated?.();
        setOpen(false);
      } else {
        setLoading(false);
        toast.error(result.error || "Failed to create retrospective");
      }
    } catch (err) {
      setLoading(false);
      console.error(err);
      toast.error("Something went wrong");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="px-4 py-2 bg-primary cursor-pointer text-white rounded">
        Create New Retrospective
      </DialogTrigger>
      <DialogContent className="space-y-4">
        <DialogHeader>
          <DialogTitle>Create New Retrospective</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="flex flex-col gap-[9px]">
            <label
              htmlFor="Title"
              className="text-[#09090B] text-[14px] font-medium"
            >
              Title
            </label>
            <input
              type="text"
              id="Title"
              placeholder="Sprint 1 Review"
              {...register("title")}
              className="border-2 transition-all duration-300 border-gray-300 focus:border-[#A1A1AA] rounded-[6px] px-3 py-2"
            />
            {errors.title && (
              <span className="text-red-500 font-medium text-sm">
                {errors.title.message}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-[9px]">
            <label
              htmlFor="Description"
              className="text-[#09090B] text-[14px] font-medium"
            >
              Description
            </label>
            <textarea
              id="Description"
              rows={4}
              {...register("description")}
              placeholder="Description"
              className="border-2 resize-none transition-all duration-300 border-gray-300 focus:border-[#A1A1AA] rounded-[6px] px-3 py-2"
            />
            {errors.description && (
              <p className="text-red-500 text-sm">
                {errors.description.message}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-[9px]">
            <label className="text-[#09090B] text-[14px] font-medium">
              Participants
            </label>
            {participants.map((email, index) => (
              <input
                key={index}
                type="email"
                placeholder={`Participant Email ${index + 1}`}
                value={email}
                onChange={(e) => handleParticipantChange(index, e.target.value)}
                className="border-2 transition-all duration-300 border-gray-300 focus:border-[#A1A1AA] rounded-[6px] px-3 py-2"
              />
            ))}
            <button
              type="button"
              onClick={addParticipant}
              className="text-blue-600 hover:cursor-pointer hover:underline text-sm mt-1 flex items-center gap-1 w-fit"
            >
              <Plus className="w-4 h-4" /> Add more
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary disabled:cursor-not-allowed cursor-pointer mt-2 hover:bg-primary/70 text-white p-2 rounded"
          >
            {loading ? (
              <div className="flex justify-center items-center gap-1">
                <LoadingSpinner /> Creating...
              </div>
            ) : (
              "Create Retrospective"
            )}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateNewRetrospectiveModal;
