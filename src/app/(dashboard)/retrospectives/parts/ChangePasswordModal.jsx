"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useForm } from "react-hook-form";
import { sendPasswordResetEmail } from "firebase/auth";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { EmailIcon } from "@/app/(auth)/components/icons";
import { toast } from "sonner";
import { auth } from "@/app/firebase";

const formSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

const ChangePasswordModal = ({ open, setOpen }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  const InputStyles =
    "h-[44px] w-full placeholder:text-[#71717A] text-black !text-[16px] font-normal ring-0 outline-none shadow-none border-none focus:ring-0 focus:outline-none focus-visible:ring-0";

  const onSubmit = async (data) => {
    try {
      await sendPasswordResetEmail(auth, data.email);
      toast.success("Please check your email for a password reset link.");
      reset();
      setOpen(false);
    } catch (error) {
      toast.error(error.message || "Something went wrong");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-[18px] text-left font-bold">
            Change Password
          </DialogTitle>
          <p className="text-[14px] text-left font-normal text-[#71717A] mb-2">
            Enter your email address below to receive a link to change your
            password.
          </p>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 m-auto">
          <div className="flex flex-col gap-[9px]">
            <label
              htmlFor="email"
              className="text-[#09090B] text-left !text-[14px] font-medium"
            >
              Email
            </label>
            <div className="flex border-2 pr-[13px] transition-all duration-300 border-[#E4E4E7] focus-within:border-[#A1A1AA] rounded-[6px] items-center">
              <div className="px-[13px]">
                <EmailIcon />
              </div>
              <input
                type="text"
                id="email"
                placeholder="johnmiles@example.com"
                {...register("email")}
                className={InputStyles}
              />
            </div>
            {errors.email && (
              <span className="text-red-500 font-medium text-[12px]">
                {errors.email.message}
              </span>
            )}
          </div>

          <div className="flex gap-[24px] mt-[10px] items-center justify-center">
            <button
              type="button"
              onClick={() => {
                reset();
                setOpen(false);
              }}
              className="bg-white px-3 border h-[40px] w-auto sm:w-[150px] rounded border-gray-400 text-gray-700 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className=" w-auto px-3 sm:w-[150px] text-[16px] font-medium rounded hover:bg-[#0001FF]/70 transition-all duration-150 cursor-pointer text-white bg-[#0001FF] h-[40px]"
            >
              Submit
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ChangePasswordModal;
