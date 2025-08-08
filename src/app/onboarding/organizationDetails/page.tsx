"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useOnboarding } from "@/src/components/OnboardingContext";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/src/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/src/components/ui/command";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn, getAllStates, getCitiesForState } from "@/src/lib/utils";

const orgDetailsSchema = z.object({
  name: z.string().min(1, { message: "Company name is required" }),
  nature_of_service: z.string().optional(),
  email: z.string().email({ message: "Please enter a valid email address" }),
  phone: z
    .string()
    .length(10, { message: "Phone number must contain 10 digits" })
    .regex(/^\d{10}$/, { message: "Phone number must contain only digits" }),
  contact_person: z.string().min(1, { message: "Contact person is required" }),
  address: z.string().min(1, { message: "Address is required" }),
  union_territory: z.string().min(1, { message: "State is required" }),
  city: z.string().min(1, { message: "City is required" }),
  pincode: z
    .string()
    .min(6, { message: "Valid pincode is required" })
    .max(6, { message: "Pincode must be 6 digits" })
    .regex(/^\d{6}$/, { message: "Pincode must contain only numbers" }),
});

type OrgDetailsFormValues = z.infer<typeof orgDetailsSchema>;

export default function OrganizationDetailsPage() {
  const router = useRouter();
  const { setSteps, setCompanyData, companyData } = useOnboarding();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [availableCities, setAvailableCities] = useState<string[]>([]);
  const [statesList, setStatesList] = useState<
    Array<{ id: string; name: string; code: string }>
  >([]);
  const [open, setOpen] = useState(false);
  const [pincodeError, setPincodeError] = useState<string | null>(null);
  const [isLoadingPincode, setIsLoadingPincode] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
  } = useForm<OrgDetailsFormValues>({
    resolver: zodResolver(orgDetailsSchema),
    defaultValues: {
      name: companyData.name || "",
      nature_of_service: companyData.nature_of_service || "",
      email: companyData.email || "",
      phone: companyData.phone || "",
      contact_person: companyData.contact_person || "",
      address: companyData.address || "",
      union_territory: companyData.state || "",
      city: companyData.city || "",
      pincode: companyData.pincode || "",
    },
  });

  useEffect(() => {
    const states = getAllStates();
    setStatesList(states);
  }, []);

  const selectedState = watch("union_territory");
  const pincode = watch("pincode");

  useEffect(() => {
    if (selectedState) {
      const cities = getCitiesForState(selectedState);
      setAvailableCities(cities);

      if (cities.length > 0 && !cities.includes(watch("city"))) {
        setValue("city", "");
      }
    } else {
      setAvailableCities([]);
    }
  }, [selectedState, setValue, watch]);

  useEffect(() => {
    if (pincode && pincode.length === 6) {
      fetchPincodeDetails(pincode);
    } else {
      setPincodeError(null);
    }
  }, [pincode]);

  const fetchPincodeDetails = async (pincode: string) => {
    setIsLoadingPincode(true);
    setPincodeError(null);

    try {
      const response = await fetch(
        `https://api.postalpincode.in/pincode/${pincode}`
      );
      const data = await response.json();

      if (
        data &&
        data[0] &&
        data[0].Status === "Success" &&
        data[0].PostOffice &&
        data[0].PostOffice.length > 0
      ) {
        const postOfficeData = data[0].PostOffice[0];

        setValue("union_territory", postOfficeData.State);
        setValue("city", postOfficeData.District);
      } else {
        setPincodeError("Invalid pincode");
      }
    } catch (error) {
      console.error("Error fetching pincode data:", error);
      setPincodeError(
        "Error fetching location data. Please enter state and city manually."
      );
    } finally {
      setIsLoadingPincode(false);
    }
  };

  const onSubmit = (data: OrgDetailsFormValues) => {
    setIsSubmitting(true);

    setCompanyData({ ...companyData, ...data });

    setSteps({ orgDetails: true, compliance: true, uploadDocs: false });

    router.push("/onboarding/compliance");
  };

  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">
        Organization details
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-[#000000B2] font-semibold">
              Company name<span className="text-red-500">*</span>
            </Label>
            <Input
              id="name"
              className={`bg-[#F5F5F5] py-4 ${
                errors.name ? "border-red-500" : ""
              }`}
              {...register("name")}
            />
            {errors.name && (
              <p className="text-red-500 text-xs">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="nature_of_service"
              className="text-[#000000B2] font-semibold"
            >
              Nature of service
            </Label>
            <Input
              id="nature_of_service"
              className="bg-[#F5F5F5] py-4"
              {...register("nature_of_service")}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-[#000000B2] font-semibold">
              Email id<span className="text-red-500">*</span>
            </Label>
            <Input
              id="email"
              type="email"
              className={`bg-[#F5F5F5] py-4 ${
                errors.email ? "border-red-500" : ""
              }`}
              {...register("email")}
            />
            {errors.email && (
              <p className="text-red-500 text-xs">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="text-[#000000B2] font-semibold">
              Phone number<span className="text-red-500">*</span>
            </Label>
            <Input
              id="phone"
              className={`bg-[#F5F5F5] py-4 ${
                errors.phone ? "border-red-500" : ""
              }`}
              {...register("phone")}
            />
            {errors.phone && (
              <p className="text-red-500 text-xs">{errors.phone.message}</p>
            )}
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="address" className="text-[#000000B2] font-semibold">
              Address<span className="text-red-500">*</span>
            </Label>
            <Input
              id="address"
              className={`bg-[#F5F5F5] py-4 ${
                errors.address ? "border-red-500" : ""
              }`}
              {...register("address")}
            />
            {errors.address && (
              <p className="text-red-500 text-xs">{errors.address.message}</p>
            )}
          </div>

          {/* State Combobox */}
          <div className="space-y-2">
            <Label htmlFor="state" className="text-[#000000B2] font-semibold">
              State<span className="text-red-500">*</span>
            </Label>
            <Controller
              name="union_territory"
              control={control}
              render={({ field }) => {
                return (
                  <Popover open={open} onOpenChange={setOpen}>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={open}
                        className={`w-full justify-between bg-[#F5F5F5] py-4 ${
                          errors.union_territory ? "border-red-500" : ""
                        }`}
                      >
                        {field.value ? field.value : "Select state"}
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[20rem] p-0">
                      <Command>
                        <CommandInput placeholder="Search state..." />
                        <CommandEmpty>No state found.</CommandEmpty>
                        <CommandGroup className="max-h-60 overflow-y-auto">
                          {statesList.length > 0 ? (
                            statesList.map((state) => (
                              <CommandItem
                                key={state.id}
                                value={state.name}
                                onSelect={() => {
                                  field.onChange(state.name);
                                  setOpen(false);
                                }}
                              >
                                <Check
                                  className={cn(
                                    "mr-2 h-4 w-4",
                                    field.value === state.name
                                      ? "opacity-100"
                                      : "opacity-0"
                                  )}
                                />
                                {state.name}
                              </CommandItem>
                            ))
                          ) : (
                            <CommandItem disabled>
                              No states available
                            </CommandItem>
                          )}
                        </CommandGroup>
                      </Command>
                    </PopoverContent>
                  </Popover>
                );
              }}
            />
            {errors.union_territory && (
              <p className="text-red-500 text-xs">
                {errors.union_territory.message}
              </p>
            )}
          </div>

          {/* City Combobox */}
          <div className="space-y-2">
            <Label htmlFor="city" className="text-[#000000B2] font-semibold">
              City<span className="text-red-500">*</span>
            </Label>
            <Controller
              name="city"
              control={control}
              render={({ field }) => (
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      role="combobox"
                      aria-expanded={false}
                      disabled={!selectedState}
                      className={`w-full justify-between bg-[#F5F5F5] py-4 ${
                        errors.city ? "border-red-500" : ""
                      }`}
                    >
                      {field.value
                        ? field.value
                        : selectedState
                        ? "Select city"
                        : "Select state first"}
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-full p-0">
                    <Command>
                      <CommandInput placeholder="Search city..." />
                      <CommandEmpty>No city found.</CommandEmpty>
                      <CommandGroup className="max-h-60 overflow-y-auto">
                        {availableCities.length > 0 ? (
                          availableCities.map((city) => (
                            <CommandItem
                              key={city}
                              value={city}
                              onSelect={() => {
                                field.onChange(city);
                              }}
                            >
                              <Check
                                className={cn(
                                  "mr-2 h-4 w-4",
                                  field.value === city
                                    ? "opacity-100"
                                    : "opacity-0"
                                )}
                              />
                              {city}
                            </CommandItem>
                          ))
                        ) : (
                          <CommandItem disabled>
                            {selectedState
                              ? "No cities available for this state"
                              : "Select a state first"}
                          </CommandItem>
                        )}
                      </CommandGroup>
                    </Command>
                  </PopoverContent>
                </Popover>
              )}
            />
            {errors.city && (
              <p className="text-red-500 text-xs">{errors.city.message}</p>
            )}
          </div>

          {/* Pincode with API integration */}
          <div className="space-y-2">
            <Label htmlFor="pincode" className="text-[#000000B2] font-semibold">
              Pincode<span className="text-red-500">*</span>
            </Label>
            <Input
              id="pincode"
              className={`bg-[#F5F5F5] py-4 ${
                errors.pincode || pincodeError ? "border-red-500" : ""
              }`}
              maxLength={6}
              {...register("pincode")}
            />
            {errors.pincode && (
              <p className="text-red-500 text-xs">{errors.pincode.message}</p>
            )}
            {pincodeError && (
              <p className="text-red-500 text-xs">{pincodeError}</p>
            )}
            {isLoadingPincode && (
              <p className="text-blue-500 text-xs">Fetching location data...</p>
            )}
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="contact_person"
              className="text-[#000000B2] font-semibold"
            >
              Contact person<span className="text-red-500">*</span>
            </Label>
            <Input
              id="contact_person"
              className={`bg-[#F5F5F5] py-4 ${
                errors.contact_person ? "border-red-500" : ""
              }`}
              {...register("contact_person")}
            />
            {errors.contact_person && (
              <p className="text-red-500 text-xs">
                {errors.contact_person.message}
              </p>
            )}
          </div>
        </div>

        <div className="flex justify-end">
          <Button
            type="submit"
            className="bg-primary text-white py-4 px-10 text-base"
            disabled={isSubmitting}
          >
            Next
          </Button>
        </div>
      </form>
    </div>
  );
}
