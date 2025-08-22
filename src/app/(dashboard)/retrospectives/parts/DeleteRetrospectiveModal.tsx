"use client";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";

export default function DeleteRetrospectiveModal({
  id,
  onDeleted,
}: {
  id: string;
  onDeleted: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/delete-retro?id=${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast.success("Retrospective deleted successfully");
        setOpen(false);
        onDeleted(); // refresh data
      } else {
        const err = await res.json();
        toast.error(err.error || "Delete failed");
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong");
    }
    setLoading(false);
  };

  return (
    <>
      <button onClick={() => setOpen(true)}>
        <Trash2
          color="#BB000C"
          className="hover:bg-red-100 cursor-pointer p-1 w-[25px] h-[25px] rounded-full"
        />
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Are you sure you want to delete this retrospective?
            </DialogTitle>
          </DialogHeader>
          <p className="text-sm text-gray-600 mb-4">
            This action cannot be undone.
          </p>
          <div className="flex justify-end gap-3">
            <Button
              variant="outline"
              onClick={() => setOpen(false)}
              className="cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={loading}
              className="cursor-pointer"
            >
              {loading ? "Deleting..." : "Yes, Delete It"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
