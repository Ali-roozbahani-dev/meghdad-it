"use client";
import styles from "@/styles/register.module.css";
import ErrorMessage from "@/components/formPages/ErrorMessage";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { LuUser, LuMail } from "react-icons/lu";
import toast from "react-hot-toast";
import axios from "axios";
import { useRouter } from "next/navigation";
import ButtonLoading from "../loading/ButtonLoading";
import { useMutation } from "@tanstack/react-query";
import { step1Schema } from "@/lib/authFormsSchema";
import z from "zod";

type Register1FormData = z.infer<typeof step1Schema>;


export default function RegisterFormStep1() {
  const router = useRouter();
  const {
    register,
    watch,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Register1FormData>({
    resolver: zodResolver(step1Schema),
  });

  const userNameValue = watch("userName");
  const emailValue = watch("email");

  const regStep1Mutation = useMutation({
    mutationFn: async (data: Register1FormData) => {
      await axios.post("http://localhost:3000/api/auth/register/step1", {
        ...data,
      });
    },
    onSuccess: () => {
      router.push("/auth/register/step2");
    },
    onError: (error) => {
      if(axios.isAxiosError(error)){
        if(error.response){
          if (error.response.status === 409) {
            toast.error("این ایمیل از قبل ثبت شده است.");
          } else {
            toast.error("خطا در اتصال به شبکه");
          }
        }
      }
    },
  });

  const submitHandler = async (data: Register1FormData) => {
    regStep1Mutation.mutate(data);
  };

  return (
    <form noValidate className="p-7" onSubmit={handleSubmit(submitHandler)}>
      <label htmlFor="userName" className="block mb-2.5">
        نام کاربری
      </label>
      <div className={styles.inpCard}>
        <input
          {...register("userName")}
          className="placeholder:text-[12px] placeholder:text-right focus:outline-0"
          style={{ direction: "ltr" }}
          type="text"
          id="userName"
          placeholder="نام کاربری خود را وارد نمایید"
        />
        {!userNameValue && <LuUser size={"22px"} className="top-2.5" />}
      </div>
      {errors.userName?.message && (
        <ErrorMessage className="my-4" message={errors.userName.message} />
      )}

      <label htmlFor="email" className="block mb-2.5">
        ایمیل
      </label>
      <div className={styles.inpCard}>
        <input
          {...register("email")}
          className="placeholder:text-[12px] placeholder:text-right focus:outline-0"
          style={{ direction: "ltr" }}
          type="email"
          id="email"
          placeholder="ایمیل خود را وارد نمایید"
        />
        {!emailValue && <LuMail size={"20px"} className="top-3.5" />}
      </div>
      {errors.email?.message && (
        <ErrorMessage className="my-4" message={errors.email.message} />
      )}

      <button
        disabled={regStep1Mutation.isPending}
        type="submit"
        className={styles.submitBtn}
      >
        {regStep1Mutation.isPending ? <ButtonLoading /> : "تائید و ادامه"}
      </button>

      <p className={styles.rulesP}>
        <span>با ثبت نام در مقداد آی تی کلیه </span>

        <Link href={"/auth/register"} className="me-1">
          قوانین و مقررات
        </Link>

        <span>استفاده از سایت را مطالعه کرده و پذیرفته‌ام. </span>
      </p>
    </form>
  );
}
