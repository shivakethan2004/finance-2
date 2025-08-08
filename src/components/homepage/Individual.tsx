"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import Link from "next/link";
import { ITRFullResponse, itrService } from "@/src/lib/api/itrService";
import { toast } from "sonner";
import { Skeleton } from "@/src/components/ui/skeleton";

const HomeCardSkeleton = () => (
  <Card className="scale-in-center">
    <CardHeader className="pb-2">
      <Skeleton className="h-6 w-3/4" />
    </CardHeader>
    <CardContent>
      <Skeleton className="h-4 w-full mt-2" />
      <Skeleton className="h-4 w-5/6 mt-2" />
    </CardContent>
    <CardFooter>
      <Skeleton className="h-8 w-24 ml-auto" />
    </CardFooter>
  </Card>
);

export default function UserHomePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [itrData, setItrData] = useState<ITRFullResponse | null>(null);
  const [incorporationData, setIncorporationData] = useState(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const itrResponse = await itrService.getITRData();
        setItrData(itrResponse);
      } catch (err) {
        console.error("Error fetching user data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  // Determine if forms are filled based on API response
  const itrSubmitted = itrData?.isFiled === true;
  const incorporationSubmitted = false;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Welcome, Atul</h1>
        <p className="text-muted-foreground">
          Let's get your business and taxes sorted—quickly and correctly.
        </p>
      </div>

      {error && (
        <div className="bg-red-50 p-4 rounded-md border border-red-200 text-red-800">
          {error}
        </div>
      )}

      <div className="flex flex-col md:flex-row gap-4 md:w-1/2">
        {loading ? (
          <>
            <HomeCardSkeleton />
            <HomeCardSkeleton />
          </>
        ) : (
          <>
            <Card className="scale-in-center">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-bold">
                  Company Incorporation
                </CardTitle>
              </CardHeader>
              <CardContent className="">
                <p className="text-sm text-muted-foreground">
                  Register your company hassle-free in just a few steps.
                </p>
              </CardContent>
              <CardFooter className="w-full">
                <Button
                  asChild
                  className="w-full justify-end flex p-0"
                  variant="link"
                >
                  <Link
                    href={
                      incorporationSubmitted
                        ? "/admin/company-incorporation/details"
                        : "/admin/company-incorporation"
                    }
                  >
                    {incorporationSubmitted ? "View Form" : "Fill Form"}
                  </Link>
                </Button>
              </CardFooter>
            </Card>

            <Card
              className={`scale-in-center ${
                itrSubmitted
                  ? "border-green-500 bg-gradient-to-br from-green-200 to-green-50 shadow-lg"
                  : ""
              } `}
            >
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-bold">ITR Form</CardTitle>
              </CardHeader>
              <CardContent className="">
                <p className="text-sm text-muted-foreground">
                  File your Income Tax Returns accurately and on time.
                </p>
              </CardContent>
              <CardFooter className=" w-full">
                <Button
                  asChild
                  className="w-full justify-end flex p-0"
                  variant="link"
                >
                  <Link
                    href={
                      itrSubmitted
                        ? "/admin/file-itr/details"
                        : "/admin/file-itr"
                    }
                  >
                    {itrSubmitted ? "View Form" : "Fill Form"}
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
