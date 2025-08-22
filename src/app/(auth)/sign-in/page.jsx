"use client";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { AuthLayout } from "../components/auth-layout";
import { GoogleButton } from "../components/google-button";
import { AuthDivider } from "../components/auth-divider";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../../firebase";
import { toast } from "sonner";

import { EyeOffIcon, EyeIcon, LockIcon, EmailIcon } from "../components/icons";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Logo } from "@/app/(dashboard)/Logo";
const signInSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    trigger,
  } = useForm({
    resolver: zodResolver(signInSchema),
  });

  const [email, password] = watch(["email", "password"]);

  useEffect(() => {
    if (email) trigger("email");
  }, [email, trigger]);

  useEffect(() => {
    if (password) trigger("password");
  }, [password, trigger]);

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, data.email, data.password);
      toast.success("Login successful!");
      router.push("/retrospectives");
    } catch (error) {
      toast.error("Invalid email or password");
    } finally {
      setIsLoading(false);
    }
  };
  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      toast.success("Google login successful!");
      router.push("/retrospectives");
    } catch (error) {
      toast.error(error.message);
    }
  };

  const InputStyles =
    "h-[44px] w-full placeholder:text-[#71717A] text-black !text-[16px] font-normal ring-0 outline-none shadow-none border-none focus:ring-0 focus:outline-none focus-visible:ring-0";
  return (
    <AuthLayout>
      <div className="sm:px-4">
        <div className="mb-[32px] lg:hidden m-auto w-[100px]">
          <Logo />
        </div>
        <h1 className="text-[34px] text-center font-bold text-[#171717]">
          Login
        </h1>
        <p className="text-[#71717A] mt-[10px] text-center mb-5 text-[14px] font-normal">
          Welcome back! Please enter your details below.
        </p>

        <GoogleButton text="Continue with Google" onClick={handleGoogleLogin} />

        <AuthDivider text="Login with email" />

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-[9px]">
              <label
                htmlFor="email"
                className="text-[#09090B] !text-[14px] font-medium"
              >
                Email
              </label>
              <div className="flex border-2 transition-all duration-300 border-[#E4E4E7] focus-within:border-[#A1A1AA] rounded-[6px] items-center">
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
            <div className="flex flex-col gap-[9px]">
              <label
                htmlFor="password"
                className="text-[#09090B] !text-[14px] font-medium"
              >
                Password
              </label>
              <div className="flex  pr-[13px] border-2 transition-all duration-300 border-[#E4E4E7] focus-within:border-[#A1A1AA] rounded-[6px] items-center">
                <div className="px-[13px]">
                  <LockIcon />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  placeholder="*********"
                  {...register("password")}
                  className={InputStyles}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  variant={"ghost"}
                  className="bg-none cursor-pointer border-none shadow-none"
                >
                  {showPassword ? <EyeIcon /> : <EyeOffIcon />}
                </button>
              </div>
              {errors.password && (
                <span className="text-red-500 font-medium text-[12px]">
                  {errors.password.message}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-end justify-end">
            <Link
              href="/forgot-password"
              className="text-[11px] underline font-medium text-blue-600 hover:text-blue-500 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full h-10 text-[16px] font-medium rounded hover:bg-[#0001FF]/70 transition-all duration-150 cursor-pointer text-white bg-[#0001FF] disabled:opacity-50"
          >
            {isLoading ? "Signing you in ..." : "Login"}
          </button>
        </form>

        <div className="text-center mt-5 text-[#71717A] text-[12px] font-medium">
          Not registered yet?{" "}
          <a
            href="/sign-up"
            className="text-blue-600 hover:text-blue-500 hover:underline"
          >
            Create an Account
          </a>
        </div>
      </div>
    </AuthLayout>
  );
};

export default SignIn;
