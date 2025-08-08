// "use client";

// import { useState, useEffect } from "react";
// import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
// import { Loader2, FileText, Check, X } from "lucide-react";
// import { toast } from "sonner";
// import { ITRFullResponse, ITRResponse, itrService } from "@/src/lib/api/itrService";

// export function ITRDetails() {
//   const [loading, setLoading] = useState(true);
//   const [itrData, setItrData] = useState<ITRFullResponse | null>(null);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const fetchITRData = async () => {
//       try {
//         const data = await itrService.getITRData();
//         setItrData(data);
//       } catch (err) {
//         console.error("Error fetching ITR data:", err);
//         setError("Failed to load your ITR details. Please try again later.");
//         toast.error("Failed to load ITR details");
//       } finally {
//         setLoading(false);
//       }
//     };

//     // Only fetch if ITR is submitted
//     if (localStorage.getItem("itrSubmitted") === "true") {
//       fetchITRData();
//     } else {
//       setLoading(false);
//     }
//   }, []);

//   if (loading) {
//     return (
//       <Card>
//         <CardContent className="pt-6 flex flex-col items-center justify-center min-h-[200px]">
//           <Loader2 className="h-8 w-8 animate-spin text-primary mb-2" />
//           <p>Loading your ITR details...</p>
//         </CardContent>
//       </Card>
//     );
//   }

//   if (error) {
//     return (
//       <Card>
//         <CardContent className="pt-6">
//           <div className="text-red-500">{error}</div>
//         </CardContent>
//       </Card>
//     );
//   }

//   if (!itrData) {
//     return null;
//   }

  

//   return (
//     <Card>
//       <CardHeader>
//         <CardTitle className="text-xl font-bold flex items-center">
//           <FileText className="h-5 w-5 mr-2 text-primary" />
//           Your ITR Details
//         </CardTitle>
//       </CardHeader>
//       <CardContent className="space-y-4">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           <div>
//             <h3 className="font-semibold text-primary mb-2">
//               Personal Information
//             </h3>
//             <div className="space-y-2">
//               <div className="flex justify-between">
//                 <span className="text-sm text-gray-500">Name:</span>
//                 <span className="font-medium">{itrData.name}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-sm text-gray-500">PAN Number:</span>
//                 <span className="font-medium">{itrData.pan_number}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-sm text-gray-500">Email:</span>
//                 <span className="font-medium">{itrData.email}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-sm text-gray-500">Contact Number:</span>
//                 <span className="font-medium">{itrData.contact_number}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-sm text-gray-500">Address:</span>
//                 <span className="font-medium">{itrData.current_address}</span>
//               </div>
//             </div>
//           </div>

//           <div>
//             <h3 className="font-semibold text-primary mb-2">Bank Details</h3>
//             <div className="space-y-2">
//               <div className="flex justify-between">
//                 <span className="text-sm text-gray-500">Bank Name:</span>
//                 <span className="font-medium">
//                   {itrData.bank_name || "Not provided"}
//                 </span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-sm text-gray-500">Account Type:</span>
//                 <span className="font-medium">
//                   {itrData.account_type || "Not provided"}
//                 </span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-sm text-gray-500">IFSC Code:</span>
//                 <span className="font-medium">
//                   {itrData.ifsc_code || "Not provided"}
//                 </span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-sm text-gray-500">Account Number:</span>
//                 <span className="font-medium">
//                   {itrData.account_number || "Not provided"}
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div>
//           <h3 className="font-semibold text-primary mb-2">
//             Questionnaire Responses
//           </h3>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
//             <div className="flex items-center justify-between">
//               <span className="text-sm">Income from House property:</span>
//               {itrData.income_from_house_property ? (
//                 <Check className="h-4 w-4 text-green-500" />
//               ) : (
//                 <X className="h-4 w-4 text-red-500" />
//               )}
//             </div>
//             <div className="flex items-center justify-between">
//               <span className="text-sm">Trade in Securities:</span>
//               {itrData.trade_in_securities ? (
//                 <Check className="h-4 w-4 text-green-500" />
//               ) : (
//                 <X className="h-4 w-4 text-red-500" />
//               )}
//             </div>
//             <div className="flex items-center justify-between">
//               <span className="text-sm">Holds Unlisted/Foreign Shares:</span>
//               {itrData.holds_unlisted_or_foreign_shares ? (
//                 <Check className="h-4 w-4 text-green-500" />
//               ) : (
//                 <X className="h-4 w-4 text-red-500" />
//               )}
//             </div>
//             <div className="flex items-center justify-between">
//               <span className="text-sm">Is Director:</span>
//               {itrData.is_director ? (
//                 <Check className="h-4 w-4 text-green-500" />
//               ) : (
//                 <X className="h-4 w-4 text-red-500" />
//               )}
//             </div>
//             <div className="flex items-center justify-between">
//               <span className="text-sm">Income from Business:</span>
//               {itrData.income_from_business ? (
//                 <Check className="h-4 w-4 text-green-500" />
//               ) : (
//                 <X className="h-4 w-4 text-red-500" />
//               )}
//             </div>
//             <div className="flex items-center justify-between">
//               <span className="text-sm">Has Foreign Account:</span>
//               {itrData.has_foreign_account ? (
//                 <Check className="h-4 w-4 text-green-500" />
//               ) : (
//                 <X className="h-4 w-4 text-red-500" />
//               )}
//             </div>
//             <div className="flex items-center justify-between">
//               <span className="text-sm">Stayed in India &gt;180 days:</span>
//               {itrData.stayed_in_india_180_days ? (
//                 <Check className="h-4 w-4 text-green-500" />
//               ) : (
//                 <X className="h-4 w-4 text-red-500" />
//               )}
//             </div>
//           </div>
//         </div>

//         <div>
//           <h3 className="font-semibold text-primary mb-2">
//             Uploaded Documents
//           </h3>
//           <div className="space-y-2">
//             <div className="flex items-center">
//               <FileText className="h-5 w-5 text-primary mr-2" />
//               <span>Form 16</span>
//             </div>
//             <div className="flex items-center">
//               <FileText className="h-5 w-5 text-primary mr-2" />
//               <span>Securities Statement</span>
//             </div>
//           </div>
//         </div>

//         <div className="bg-green-50 p-4 rounded-md border border-green-200">
//           <p className="text-green-700 flex items-center">
//             <Check className="h-5 w-5 mr-2" />
//             Your ITR filing has been submitted successfully. Our team will
//             process it and get back to you if any additional information is
//             needed.
//           </p>
//         </div>
//       </CardContent>
//     </Card>
//   );
// }
