"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/src/components/ui/button";
import { Label } from "@/src/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/src/components/ui/radio-group";
import { Loader2 } from "lucide-react";
import { QuestionnaireFormValues, questionnaireSchema } from "@/src/lib/validations/itr";

interface QuestionnaireFormProps {
  onSubmit: (data: QuestionnaireFormValues) => Promise<void>;
  onBack: () => void;
  isSubmitting: boolean;
  defaultValues?: Partial<QuestionnaireFormValues>;
}

export function QuestionnaireForm({
  onSubmit,
  onBack,
  isSubmitting,
  defaultValues = {},
}: QuestionnaireFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<QuestionnaireFormValues>({
    resolver: zodResolver(questionnaireSchema),
    defaultValues: {
      income_from_house_property: "false",
      trade_in_securities: "false",
      holds_unlisted_or_foreign_shares: "false",
      is_director: "false",
      income_from_business: "false",
      has_foreign_account: "false",
      stayed_in_india_180_days: "false",
      additional_info: "",
      ...defaultValues,
    },
  });

  // Helper function to render radio options
  const renderRadioOptions = (
    name: keyof QuestionnaireFormValues,
    question: string
  ) => (
    <div className="space-y-2">
      <Label className="font-normal">{question}</Label>
      <RadioGroup
        defaultValue={defaultValues[name] || "false"}
        {...register(name)}
        className="flex space-x-4"
      >
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="true" id={`${name}-yes`} />
          <Label htmlFor={`${name}-yes`} className="font-normal">
            Yes
          </Label>
        </div>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="false" id={`${name}-no`} />
          <Label htmlFor={`${name}-no`} className="font-normal">
            No
          </Label>
        </div>
      </RadioGroup>
    </div>
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <h2 className="text-xl font-semibold mb-4">Questionnaire</h2>

      <div className="space-y-6">
        {renderRadioOptions(
          "income_from_house_property",
          "Do you have income from House property?"
        )}

        {renderRadioOptions(
          "trade_in_securities",
          "Do you trade in Shares/Mutual Funds?"
        )}

        {renderRadioOptions(
          "holds_unlisted_or_foreign_shares",
          "Do you hold shares in any startup, unlisted companies or foreign companies?"
        )}

        {renderRadioOptions(
          "is_director",
          "Are you a director in any company?"
        )}

        {renderRadioOptions(
          "income_from_business",
          "Do you have income from business & Profession as well?"
        )}

        {renderRadioOptions(
          "has_foreign_account",
          "Do you hold bank account or asset in any country outside India?"
        )}

        {renderRadioOptions(
          "stayed_in_india_180_days",
          "Were you in India for more than 180 days in the last financial year (Apr24 - Mar25)?"
        )}

        <div className="space-y-2">
          <Label htmlFor="additional_info">
            Any additional input you want us to know
          </Label>
          <textarea
            id="additional_info"
            {...register("additional_info")}
            className="w-full min-h-[100px] p-2 border rounded-md"
          />
        </div>
      </div>

      <div className="flex justify-between">
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          disabled={isSubmitting}
        >
          Back
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            "Submit"
          )}
        </Button>
      </div>
    </form>
  );
}
