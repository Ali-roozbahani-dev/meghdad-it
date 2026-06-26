"use client";
import ErrrorMessage from "@/components/formPages/ErrorMessage";
import { LuLock } from "react-icons/lu";
import styles from "@/styles/register.module.css";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import axios from "axios";
import { useState } from "react";
import ButtonLoading from "../loading/ButtonLoading";
import { useMutation } from "@tanstack/react-query";
import { step2Schema } from "@/lib/authFormsSchema";
import z from "zod";

type Register1FormData = z.infer<typeof step2Schema>;

export default function RegisterFormStep2() {
  const [showErrors, setShowErrors] = useState(false);
  const router = useRouter();
  const {
    register,
    watch,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Register1FormData>({
    resolver: zodResolver(step2Schema),
  });
  const passwordValue = watch("password");
  const confirmPasswordValue = watch("confirmPassword");

  const regStep2Mutation = useMutation({
    mutationFn: async (data: Register1FormData) => {
      await axios.post("http://localhost:3000/api/auth/register/step2", {
        ...data,
      });
    },
    onSuccess: () => {
      toast.success("ثبت نام با موفقیت انجام شد.");
      router.push("/auth/login");
    },
    onError: () => {
      toast.error("خطا در اتصال به شبکه");
    },
  });

  const submitHandler = async (data: Register1FormData) => {
    regStep2Mutation.mutate(data);
  };

  const invalidSubmitHandler = () => {
    setShowErrors(true);
  };
  const changeHandler = () => {
    setShowErrors(false);
  };

  return (
    <form
      onChange={changeHandler}
      onSubmit={handleSubmit(submitHandler, invalidSubmitHandler)}
      className="p-5"
    >
      <label htmlFor="password" className="block mb-2.5">
        رمز عبور
      </label>
      <div className={styles.inpCard}>
        <input
          {...register("password")}
          className="placeholder:text-[12px] placeholder:text-right focus:outline-0"
          style={{ direction: "ltr" }}
          type="password"
          id="password"
          placeholder="رمز عبور خود را وارد نمایید"
        />
        {!passwordValue && <LuLock size={"18px"} className="top-3" />}
      </div>
      {errors.password?.message && (
        <ErrrorMessage className="my-4" message={errors.password.message} />
      )}

      <label htmlFor="confirmPassword" className="block mb-2.5">
        تکرار رمز عبور
      </label>
      <div className={styles.inpCard}>
        <input
          {...register("confirmPassword")}
          className="placeholder:text-[12px] placeholder:text-right focus:outline-0"
          style={{ direction: "ltr" }}
          type="password"
          id="confirmPassword"
          placeholder="رمز عبور خود را تکرار نمایید"
        />
        {!confirmPasswordValue && <LuLock size={"18px"} className="top-3" />}
      </div>
      {errors.confirmPassword?.message && showErrors && (
        <ErrrorMessage
          className="my-4"
          message={errors.confirmPassword.message}
        />
      )}

      <button
        disabled={regStep2Mutation.isPending}
        type="submit"
        className={styles.submitBtn}
      >
        {regStep2Mutation.isPending ? <ButtonLoading /> : " ثبت نام"}
      </button>
    </form>
  );
}
