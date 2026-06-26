import ErrrorMessage from "@/components/formPages/ErrorMessage";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { AdminEditUserSchema } from "@/lib/authFormsSchema";
import { UserClient } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import z from "zod";

interface AxiosData{
  message: string; 
  user: UserClient;
}

type FormData = z.infer<typeof AdminEditUserSchema>;

export function FormEdit({ user }: {user: UserClient}) {
  const queryClient = useQueryClient();
  const { _id, userName, email, role } = user;
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(AdminEditUserSchema),
    defaultValues: {
      userName,
      email,
      role,
    },
  });

  const editMutation = useMutation({
    mutationFn: async (data: FormData): Promise<UserClient> =>{
      const res = await axios.patch<AxiosData>(`/api/users/${_id}`, data);
      return res.data.user ;
    },
    onSuccess: () => {
      toast.success("تغییرات ذخیره شد");
      queryClient.invalidateQueries({
        queryKey: ["admin-users"],
      });
    },
    onError: (error) => {
      toast.error("خطایی رخ داد");
    },
  });

  const submitHandler = (data: FormData) => {
    editMutation.mutate(data);
  };

  return (
    <form
      noValidate
      className="w-full max-w-sm"
      onSubmit={handleSubmit(submitHandler)}
    >
      <FieldGroup>
        <Field className={"my-0"}>
          <FieldLabel htmlFor="userName">Name</FieldLabel>
          <Input
            {...register("userName")}
            id="userName"
            type="text"
            placeholder="نام کاربری"
          />
        </Field>
        {errors.userName?.message && (
          <ErrrorMessage className={"my-0"} message={errors.userName.message} />
        )}
        <Field>
          <FieldLabel htmlFor="form-email">Email</FieldLabel>
          <Input
            {...register("email")}
            id="form-email"
            type="email"
            placeholder="name@example.com"
          />
        </Field>
        {errors.email?.message && <ErrrorMessage message={errors.email.message} />}
        <div className="grid grid-cols-2 gap-4">
          <Field>
            <FieldLabel htmlFor="form-country">نقش</FieldLabel>
            <Controller
              name="role"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="admin">ادمین</SelectItem>
                    <SelectItem value="user">کاربر</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </Field>
        </div>
        <Button disabled={editMutation.isPending} type="submit">
          {editMutation.isPending ? <Spinner /> : "ویرایش"}
        </Button>
      </FieldGroup>
    </form>
  );
}
