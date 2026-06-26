"use client";
import styles from "@/styles/loginPage.module.css";
import ErrorMessage from "@/components/formPages/ErrorMessage";
import Link from "next/link";
import { LuMail, LuLock } from "react-icons/lu";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import ButtonLoading from "../loading/ButtonLoading";
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { loginSchema } from "@/lib/authFormsSchema";
import z from "zod";

type LoginFormData = z.infer<typeof loginSchema>;

interface LoginResponse{
  message: string;
  role: "user" | "admin";
}

export default function LoginForm() {
  const queryClient = useQueryClient()
  const router = useRouter();
  const [showErrors, setShowErrors] = useState(false);
  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const emailValue = watch("email");
  const passwordValue = watch("password");

  const loginMutation = useMutation({
    mutationFn: async (data: LoginFormData): Promise<LoginResponse> => {
      const res = await axios.post<LoginResponse>(
        "http://localhost:3000/api/auth/login",
        data,
      );
      return res.data;
    },
    onSuccess: (data) => {
      toast.success("ورود با موفقیت"); 
      queryClient.invalidateQueries({
        queryKey: ["user"]
      })

      if (data.role === "user") {
        router.push("/panel/user");
      } else {
        router.push("/panel/admin");
      }
    },
    onError: (error) => {
      if (axios.isAxiosError(error)){
        if (error.response) {
          if (error.response.status === 401) {
            toast.error("ایمیل یا رمز عبور اشتباه است.");
          } else {
            toast.error("خطا در اتصال به شبکه");
          }
        } else {
          toast.error("خطای غیرمنتظره رخ داد");
        }
      }
    },
  });

  const submitHandler = (data: LoginFormData) => {
    setShowErrors(false);
    loginMutation.mutate(data);
  };

  const invalidSubmitHandler = () => {
    setShowErrors(true);
  };
  const changeHandler = () => {
    setShowErrors(false);
  };

  return (
    <form
      noValidate
      className="p-5"
      onChange={changeHandler}
      onSubmit={handleSubmit(submitHandler, invalidSubmitHandler)}
    >
      <label htmlFor="email" className="block mb-2.5">
        ایمیل
      </label>
      <div className={styles.inpCard}>
        <input
          className="placeholder:text-[12px] placeholder:text-right focus:outline-0"
          {...register("email")}
          style={{ direction: "ltr" }}
          type="email"
          id="email"
          placeholder="ایمیل خود را وارد نمایید"
        />
        {!emailValue && <LuMail size={"20px"} className="top-3.5" />}
      </div>

      <div className={styles.passwordLabel}>
        <label htmlFor="password">کلمه عبور</label>
        <Link
          href={"/auth/forgotpassword"}
          className={`text-[rgb(28,162,189)] hover:text-[#353535] text-[12px] ${styles.linkStyle}`}
        >
          رمز عبور خود را فراموش کرده‌ام
        </Link>
      </div>

      <div className={styles.inpCard}>
        <input
          className="placeholder:text-[12px] placeholder:text-right focus:outline-0"
          {...register("password")}
          style={{ direction: "ltr" }}
          type="password"
          id="password"
          placeholder="رمز عبور خود را وارد نمایید"
        />
        {!passwordValue && <LuLock size={"18px"} className="top-3" />}
      </div>
      <button
        disabled={loginMutation.isPending}
        type="submit"
        className={styles.submitBtn}
      >
        {loginMutation.isPending ? <ButtonLoading /> : "ورود به سایت"}
      </button>

      <div className={styles.rememberCheckbox}>
        <input type="checkbox" name="checkbox" id="checkbox" />
        <label htmlFor="checkbox">مرا به خاطر بسپار</label>
      </div>
      {showErrors && (errors.email || errors.password) && (
        <ErrorMessage
          className="my-4"
          message={"ایمیل یا کلمه عبور اشتباه است."}
        />
      )}
    </form>
  );
}
