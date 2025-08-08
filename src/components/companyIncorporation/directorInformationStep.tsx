"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/src/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/src/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import { Switch } from "@/src/components/ui/switch";
import { Plus } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/src/components/ui/form";
import {
  CompanyIncorporationFormData,
  Director,
} from "@/src/lib/api/incorporationService";
import { useState } from "react";

// Validation schema for a single director
const directorSchema = z.object({
  name: z.string().min(3, "Director name must be at least 3 characters"),
  pan: z
    .string()
    .regex(
      /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
      "Invalid PAN format (e.g., ABCDE1234F)"
    ),
  identification_number: z.string().optional(),
  director_dsc: z.boolean(),
  place_of_birth: z.string().min(2, "Place of birth must be specified"),
  indian_citizenship: z.boolean(),
  indian_resident: z.boolean(),
  occupation: z.string().min(2, "Occupation must be specified"),
  occupation_type: z.string().min(1, "Please select an occupation type"),
  educational_qualification: z.string().min(2, "Education must be specified"),
  designation: z.string().optional(),
  government_id: z.string().optional(),
  email_id: z.string().email("Invalid email format"),
  phone_number: z
    .string()
    .regex(/^[0-9]{10}$/, "Phone number must be 10 digits"),
  allocation_of_shares: z.coerce
    .number()
    .min(0, "Number of shares cannot be negative"),
  allocation_of_shares_percentage: z.coerce
    .number()
    .min(0, "Value per share cannot be negative"),
  split_percentage: z.coerce.number().optional(),
  authorized_capital_no_of_share: z.coerce.number().optional(),
  authorized_capital_value_per_share: z.coerce.number().optional(),
  subscribed_capital_no_of_share: z.coerce.number().optional(),
  subscribed_capital_value_per_share: z.coerce.number().optional(),
});

// Validation schema for the incorporation step
const directorInformationSchema = z.object({
  directors: z.array(directorSchema),
  authorized_capital: z.coerce
    .number()
    .min(1, "Authorized capital must be greater than 0"),
  total_amount_in: z.coerce
    .number()
    .min(1, "Total amount must be greater than 0"),
  allocation_of_share_capital: z.string().min(1, "This field is required"),
  total_amount_allocation: z.coerce
    .number()
    .min(1, "Total amount must be greater than 0"),
});

type DirectorInformationFormValues = z.infer<typeof directorInformationSchema>;

interface DirectorInformationStepProps {
  formData: CompanyIncorporationFormData;
  updateFormData: (data: Partial<CompanyIncorporationFormData>) => void;
  prevStep: () => void;
  nextStep: () => void;
}

export function DirectorInformationStep({
  formData,
  updateFormData,
  prevStep,
  nextStep,
}: DirectorInformationStepProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialize form with React Hook Form
  const form = useForm<DirectorInformationFormValues>({
    resolver: zodResolver(directorInformationSchema),
    defaultValues: {
      directors: formData.directors,
      authorized_capital: formData.authorized_capital || 0,
      total_amount_in: formData.total_amount_in || 0,
      allocation_of_share_capital: formData.allocation_of_share_capital || "",
      total_amount_allocation: formData.total_amount_allocation || 0,
    },
  });

  // Add a new director
  const addDirector = () => {
    const currentDirectors = form.getValues("directors");

    // Clone the empty director template from the first director
    const emptyDirector: Director = {
      name: "",
      pan: "",
      identification_number: "",
      director_dsc: false,
      place_of_birth: "",
      indian_citizenship: true,
      indian_resident: true,
      occupation: "",
      occupation_type: "",
      educational_qualification: "",
      government_id: "",
      email_id: "",
      phone_number: "",
      split_percentage: 0,
      authorized_capital_no_of_share: 0,
      authorized_capital_value_per_share: 0,
      subscribed_capital_no_of_share: 0,
      subscribed_capital_value_per_share: 0,
      allocation_of_shares: 0,
      allocation_of_shares_percentage: 0,
    };

    form.setValue("directors", [...currentDirectors, emptyDirector]);
  };

  // Handle form submission
  const onSubmit = (values: DirectorInformationFormValues) => {
    setIsSubmitting(true);

    // Update the parent form data
    updateFormData({
      directors: values.directors.map((d) => ({
        ...d,
        identification_number: d.identification_number ?? "",
        government_id: d.government_id ?? "",
        designation: d.designation ?? "",
        split_percentage: d.split_percentage ?? 0,
        authorized_capital_no_of_share: d.authorized_capital_no_of_share ?? 0,
        authorized_capital_value_per_share: d.authorized_capital_value_per_share ?? 0,
        subscribed_capital_no_of_share: d.subscribed_capital_no_of_share ?? 0,
        subscribed_capital_value_per_share: d.subscribed_capital_value_per_share ?? 0,
      })),
      authorized_capital: values.authorized_capital,
      total_amount_in: values.total_amount_in,
      allocation_of_share_capital: values.allocation_of_share_capital,
      total_amount_allocation: values.total_amount_allocation,
    });

    setIsSubmitting(false);
    nextStep();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Director Information</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {form.watch("directors").map((director, index) => (
              <div
                key={index}
                className="space-y-6 pb-8 border-b border-gray-200"
              >
                <h3 className="text-lg font-semibold">Director {index + 1}</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name={`directors.${index}.name`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name of the Director</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name={`directors.${index}.pan`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>PAN of Director</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name={`directors.${index}.identification_number`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          Director Identification Number (If any)
                        </FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name={`directors.${index}.director_dsc`}
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                          <FormLabel className="text-base">
                            Whether have DSC
                          </FormLabel>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name={`directors.${index}.place_of_birth`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Place of Birth</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name={`directors.${index}.indian_citizenship`}
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <FormLabel>Whether Citizen of India</FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={(value) =>
                              field.onChange(value === "yes")
                            }
                            value={field.value ? "yes" : "no"}
                            className="flex space-x-4"
                          >
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem
                                value="yes"
                                id={`citizen_yes_${index}`}
                              />
                              <Label htmlFor={`citizen_yes_${index}`}>
                                Yes
                              </Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem
                                value="no"
                                id={`citizen_no_${index}`}
                              />
                              <Label htmlFor={`citizen_no_${index}`}>No</Label>
                            </div>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name={`directors.${index}.indian_resident`}
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>Whether resident in India</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={(value) =>
                            field.onChange(value === "yes")
                          }
                          value={field.value ? "yes" : "no"}
                          className="flex space-x-4"
                        >
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem
                              value="yes"
                              id={`resident_yes_${index}`}
                            />
                            <Label htmlFor={`resident_yes_${index}`}>Yes</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem
                              value="no"
                              id={`resident_no_${index}`}
                            />
                            <Label htmlFor={`resident_no_${index}`}>No</Label>
                          </div>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name={`directors.${index}.occupation`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Occupation</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name={`directors.${index}.occupation_type`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Occupation Type</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select occupation type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Self-employed">
                              Self-employed
                            </SelectItem>
                            <SelectItem value="Professional">
                              Professional
                            </SelectItem>
                            <SelectItem value="Homemaker">Homemaker</SelectItem>
                            <SelectItem value="Student">Student</SelectItem>
                            <SelectItem value="Service">Service</SelectItem>
                            <SelectItem value="Others">Others</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name={`directors.${index}.educational_qualification`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Educational Qualification</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name={`directors.${index}.designation`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          Designation (Chairman/Executive/Non Exe.)
                        </FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select designation" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Chairman">Chairman</SelectItem>
                            <SelectItem value="Executive Director">
                              Executive Director
                            </SelectItem>
                            <SelectItem value="Non-Executive Director">
                              Non-Executive Director
                            </SelectItem>
                            <SelectItem value="Managing Director">
                              Managing Director
                            </SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name={`directors.${index}.government_id`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          Passport No./ Voter ID No, Driving License No.
                        </FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name={`directors.${index}.email_id`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email ID</FormLabel>
                        <FormControl>
                          <Input {...field} type="email" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name={`directors.${index}.phone_number`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input {...field} type="tel" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 gap-2">
                    <FormField
                      control={form.control}
                      name={`directors.${index}.allocation_of_shares`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>No of shares</FormLabel>
                          <FormControl>
                            <Input {...field} type="number" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name={`directors.${index}.allocation_of_shares_percentage`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Value Per Share</FormLabel>
                          <FormControl>
                            <Input {...field} type="number" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              </div>
            ))}

            <Button
              type="button"
              variant="outline"
              className="flex items-center"
              onClick={addDirector}
            >
              <Plus className="mr-2 h-4 w-4" /> Add Director
            </Button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
              <FormField
                control={form.control}
                name="authorized_capital"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Authorized Capital of the Proposed Company
                    </FormLabel>
                    <FormControl>
                      <Input {...field} type="number" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="total_amount_in"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Total Amount in</FormLabel>
                    <FormControl>
                      <Input {...field} type="number" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="allocation_of_share_capital"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Allocation of share capital among the subscribers
                    </FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="total_amount_allocation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Total Amount in</FormLabel>
                    <FormControl>
                      <Input {...field} type="number" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex justify-between mt-6">
              <Button type="button" variant="outline" onClick={prevStep}>
                Previous
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Next"}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
