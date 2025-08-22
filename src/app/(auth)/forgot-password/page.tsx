"use client";
import { AuthLayout } from "../components/auth-layout";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { EmailIcon } from "../components/icons";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../../firebase";
import { toast } from "sonner";

const formSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

const ForgotPassword = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(formSchema),
  });

  const router = useRouter();

  const onSubmit = async (data) => {
    try {
      await sendPasswordResetEmail(auth, data.email);
      toast.success("Please check your email for a password reset link.");
      router.push("/sign-in");
    } catch (error) {
      toast.error(error.message);
    }
  };

  const InputStyles =
    "h-[44px] w-full placeholder:text-[#71717A] text-black !text-[16px] font-normal ring-0 outline-none shadow-none border-none focus:ring-0 focus:outline-none focus-visible:ring-0";

  return (
    <div>
      <AuthLayout>
        <div className="flex max-w-[320px] flex-col">
          <p className="text-[34px] text-center font-bold text-[#171717]">
            Forget Password
          </p>
          <p className="text-[14px] text-center font-normal text-[#71717A] mt-4 mb-[28px]">
            Enter your email address
          </p>

          <form onSubmit={handleSubmit(onSubmit)}>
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

            <div className="flex gap-[24px] mt-[27px] items-center">
              <button
                onClick={() => router.push("/sign-in")}
                type="button"
                className="bg-white border h-[40px] w-[150px] rounded border-gray-400 text-gray-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="w-[150px] text-[16px] font-medium rounded hover:bg-[#0001FF]/70 transition-all duration-150 cursor-pointer text-white bg-[#0001FF] h-[40px]"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </AuthLayout>
    </div>
  );
};

export default ForgotPassword;
