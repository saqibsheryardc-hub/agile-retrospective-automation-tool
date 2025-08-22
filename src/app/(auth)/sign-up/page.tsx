"use client";
import {
  createUserWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
} from "firebase/auth";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";

import { zodResolver } from "@hookform/resolvers/zod";
import { AuthLayout } from "../components/auth-layout";
import { GoogleButton } from "../components/google-button";
import { AuthDivider } from "../components/auth-divider";
import { useRouter } from "next/navigation";
import {
  EmailIcon,
  EyeIcon,
  EyeOffIcon,
  LockIcon,
  NameIcon,
} from "../components/icons";
import { auth, googleProvider } from "../../firebase.js";
import { Logo } from "@/app/(dashboard)/Logo";
const signUpSchema = z
  .object({
    FirstName: z.string().min(1, "First name is required"),
    LastName: z.string().min(1, "Last name is required"),
    email: z.string().email("Invalid email address"),
    Password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number"),
    ConfirmPassword: z.string(),
    terms: z.literal(true, {
      errorMap: () => ({ message: "You must accept the terms and conditions" }),
    }),
  })
  .refine((data) => data.Password === data.ConfirmPassword, {
    message: "Passwords don't match",
    path: ["ConfirmPassword"],
  });

type SignUpFormData = z.infer<typeof signUpSchema>;

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
  });

  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        data.email,
        data.Password
      );
      const user = userCredential.user;
      await updateProfile(user, {
        displayName: `${data.FirstName} ${data.LastName}`,
      });

      toast.success(
        "Account created successfully! Please sign in to continue."
      );
      router.push("/sign-in");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };
  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      document.cookie = "__session=active; path=/";
      toast.success("Google login successful!");
      router.push("/retrospectives");
    } catch (error) {
      toast.error(error.message);
    }
  };
  const InputStyles =
    "h-[44px] w-full placeholder:text-[#71717A] text-black !text-[16px] font-normal ring-0 outline-none shadow-none border-none focus:ring-0 focus:outline-none focus-visible:ring-0";
  const ErrorStyles = "text-red-500 font-medium text-[12px]";
  return (
    <AuthLayout>
      <div className="space-y-6 sm:px-4">
        <div className="space-y-2 text-center">
          <div className="mb-[32px] lg:hidden mt-[30%] m-auto w-[100px]">
            <Logo />
          </div>
          <h1 className="text-[34px] text-[#171717] font-bold">
            Create an account 👋
          </h1>
          <p className="text-[#71717A] text-[14px] font-normal">
            Please create using the form below.
          </p>
        </div>

        <GoogleButton text="Continue with Google" onClick={handleGoogleLogin} />

        <AuthDivider text="Create account with" />

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-[9px]">
              <label
                htmlFor="FirstName"
                className="text-[#09090B] !text-[14px] font-medium"
              >
                First Name
              </label>
              <div className="flex border-2 transition-all duration-300 border-[#E4E4E7] focus-within:border-[#A1A1AA] rounded-[6px] items-center">
                <div className="px-[13px]">
                  <NameIcon />
                </div>
                <input
                  type="text"
                  id="FirstName"
                  placeholder="John"
                  {...register("FirstName")}
                  className={InputStyles}
                />
              </div>
              {errors.FirstName && (
                <span className={ErrorStyles}>{errors.FirstName.message}</span>
              )}
            </div>
            <div className="flex flex-col gap-[9px]">
              <label
                htmlFor="LastName"
                className="text-[#09090B] !text-[14px] font-medium"
              >
                Last Name
              </label>
              <div className="flex border-2 transition-all duration-300 border-[#E4E4E7] focus-within:border-[#A1A1AA] rounded-[6px] items-center">
                <div className="px-[13px]">
                  <NameIcon />
                </div>
                <input
                  type="text"
                  id="LastName"
                  placeholder="Miles"
                  {...register("LastName")}
                  className={InputStyles}
                />
              </div>
              {errors.LastName && (
                <span className={ErrorStyles}>{errors.LastName.message}</span>
              )}
            </div>
          </div>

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
              <span className={ErrorStyles}>{errors.email.message}</span>
            )}
          </div>

          <div className="flex flex-col gap-[9px]">
            <label
              htmlFor="Password"
              className="text-[#09090B] !text-[14px] font-medium"
            >
              Password
            </label>
            <div className="flex pr-[13px] border-2 transition-all duration-300 border-[#E4E4E7] focus-within:border-[#A1A1AA] rounded-[6px] items-center">
              <div className="px-[13px]">
                <LockIcon />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                id="Password"
                placeholder="*********"
                {...register("Password")}
                className={InputStyles}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="bg-none cursor-pointer border-none shadow-none"
              >
                {showPassword ? <EyeIcon /> : <EyeOffIcon />}
              </button>
            </div>
            {errors.Password && (
              <span className={ErrorStyles}>{errors.Password.message}</span>
            )}
          </div>

          <div className="flex flex-col gap-[9px]">
            <label
              htmlFor="ConfirmPassword"
              className="text-[#09090B] !text-[14px] font-medium"
            >
              Confirm Password
            </label>
            <div className="flex pr-[13px] border-2 transition-all duration-300 border-[#E4E4E7] focus-within:border-[#A1A1AA] rounded-[6px] items-center">
              <div className="px-[13px]">
                <LockIcon />
              </div>
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="ConfirmPassword"
                placeholder="*********"
                {...register("ConfirmPassword")}
                className={InputStyles}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="bg-none cursor-pointer border-none shadow-none"
              >
                {showConfirmPassword ? <EyeIcon /> : <EyeOffIcon />}
              </button>
            </div>
            {errors.ConfirmPassword && (
              <span className={ErrorStyles}>
                {errors.ConfirmPassword.message}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="terms"
                {...register("terms")}
                className="data-[state=checked]:bg-[#0001ff] h-4 w-4 text-white data-[state=checked]:border-[#0001ff]"
              />
              <label
                htmlFor="terms"
                className="text-[12px] font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Terms and Conditions.
              </label>
            </div>
            {errors.terms && (
              <span className="text-red-500 font-medium text-[12px]">
                {errors.terms.message}
              </span>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full h-10 text-[16px] font-medium rounded hover:bg-[#0001FF]/70 transition-all duration-150 cursor-pointer text-white bg-[#0001FF]"
          >
            {isLoading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <div className="text-center mb-4 text-[#71717A] text-[12px] font-medium">
          Already have an account?{" "}
          <a
            href="/sign-in"
            className="text-blue-600 hover:text-blue-500 hover:underline"
          >
            Sign in
          </a>
        </div>
      </div>
    </AuthLayout>
  );
};

export default SignUp;
