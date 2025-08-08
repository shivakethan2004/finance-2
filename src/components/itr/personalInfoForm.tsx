"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import {
  personalInfoSchema,
  type PersonalInfoFormValues,
} from "@/src/lib/validations/itr";

interface PersonalInfoFormProps {
  onSubmit: (data: PersonalInfoFormValues) => void;
  defaultValues?: Partial<PersonalInfoFormValues>;
}

export function PersonalInfoForm({
  onSubmit,
  defaultValues = {},
}: PersonalInfoFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PersonalInfoFormValues>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: {
      name: "",
      pan_number: "",
      password: "",
      email: "",
      contact_number: "",
      current_address: "",
      bank_account_name: "",
      account_type: "",
      ifsc_code: "",
      account_number: "",
      bank_name: "",
      director_id: "",
      foreign_assets: "",
      ...defaultValues,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <h2 className="text-xl font-semibold mb-4">Information to be filled</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="name">
            Name <span className="text-red-500">*</span>
          </Label>
          <Input
            id="name"
            {...register("name")}
            className={errors.name ? "border-red-500" : ""}
          />
          {errors.name && (
            <p className="text-red-500 text-xs">{errors.name.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="pan_number">
            PAN Number <span className="text-red-500">*</span>
          </Label>
          <Input
            id="pan_number"
            {...register("pan_number")}
            className={errors.pan_number ? "border-red-500" : ""}
          />
          {errors.pan_number && (
            <p className="text-red-500 text-xs">{errors.pan_number.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">
            Password (for Income tax portal){" "}
            <span className="text-red-500">*</span>
          </Label>
          <Input
            id="password"
            type="password"
            {...register("password")}
            className={errors.password ? "border-red-500" : ""}
          />
          {errors.password && (
            <p className="text-red-500 text-xs">{errors.password.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">
            Email ID <span className="text-red-500">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            {...register("email")}
            className={errors.email ? "border-red-500" : ""}
          />
          {errors.email && (
            <p className="text-red-500 text-xs">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact_number">
            Contact Number (Aadhar linked){" "}
            <span className="text-red-500">*</span>
          </Label>
          <Input
            id="contact_number"
            {...register("contact_number")}
            className={errors.contact_number ? "border-red-500" : ""}
          />
          {errors.contact_number && (
            <p className="text-red-500 text-xs">
              {errors.contact_number.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="current_address">
            Current Address <span className="text-red-500">*</span>
          </Label>
          <Input
            id="current_address"
            {...register("current_address")}
            className={errors.current_address ? "border-red-500" : ""}
          />
          {errors.current_address && (
            <p className="text-red-500 text-xs">
              {errors.current_address.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="bank_account_name">Name as per Bank account</Label>
          <Input id="bank_account_name" {...register("bank_account_name")} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="account_type">Account Type</Label>
          <Input id="account_type" {...register("account_type")} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="ifsc_code">IFSC Code</Label>
          <Input id="ifsc_code" {...register("ifsc_code")} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="account_number">Bank Account number</Label>
          <Input id="account_number" {...register("account_number")} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="bank_name">Bank Name</Label>
          <Input id="bank_name" {...register("bank_name")} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="director_id">Director Identification Number</Label>
          <Input id="director_id" {...register("director_id")} />
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="foreign_assets">
            Foreign Assets if any (Share/ account)
          </Label>
          <Input id="foreign_assets" {...register("foreign_assets")} />
        </div>
      </div>

      <div className="flex justify-end">
        <Button type="submit">Next</Button>
      </div>
    </form>
  );
}
