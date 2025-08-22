"use client";
import { useRouter } from "next/navigation";
import { AuthLayout } from "../components/auth-layout";
import { CheckIcon } from "../components/icons";

const ResetSuccessfull = () => {
  const router = useRouter();
  return (
    <div>
      <AuthLayout>
        <div className="bg-[#415FFF0D] px-[70px] py-[100px] rounded-md flex flex-col justify-center items-center">
          <div className="bg-[#0001FF] rounded-full flex justify-center items-center p-5">
            <CheckIcon />
          </div>
          <p className="mt-[30px] text-[#808080] text-[16px] font-normal">
            Your Password has been reset
          </p>
          <p className="text-[#2A2020] -mt-2 text-[34px] font-semibold">
            Successfully
          </p>
          <button
            className="h-[40px] w-[165px] text-[16px] font-medium rounded hover:bg-[#0001FF]/70 transition-all duration-150 cursor-pointer text-white bg-[#0001FF] mt-[35px]"
            onClick={() => router.push("/sign-in")}
          >
            Go to Login
          </button>
        </div>
      </AuthLayout>
    </div>
  );
};

export default ResetSuccessfull;
