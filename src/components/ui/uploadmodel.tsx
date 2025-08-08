"use client"

import { useRef } from "react"
import { Paperclip } from "lucide-react"
import { Button } from "./button"
import { Input } from "./input"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogClose,
 
} from "./dialog"

export function UploadModal({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const triggerFileUpload = () => {
    fileInputRef.current?.click()
  }

  const handleBack = () => {
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        {/* Header */}
        <DialogHeader className="mb-4 border-b pb-4 flex flex-row justify-between items-center">
          <DialogTitle className="text-xl font-semibold">Upload documents</DialogTitle>
          <DialogClose asChild>
            <Button className="text-gray-500 hover:text-black bg-transparent p-0">
            </Button>
          </DialogClose>
        </DialogHeader>

        {/* Upload Section */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Upload Document</label>
          <div
            onClick={triggerFileUpload}
            className="cursor-pointer flex items-center gap-2 border border-gray-300 rounded px-4 py-2 bg-gray-50 text-gray-500 hover:bg-gray-100"
          >
            <Paperclip className="h-4 w-4 -rotate-45" />
            <span className="text-sm">Attach file</span>
            <Input
              type="file"
              ref={fileInputRef}
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) {
                  // handle file logic here
                }
              }}
            />
          </div>
        </div>

        {/* Description Section */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">Document Description</label>
          <Input
            type="text"
            placeholder="Type here"
            className="w-full border border-gray-300 rounded px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Footer Buttons */}
        <DialogFooter className=" flex justify-between flex-row">
          <Button
            variant="outline"
            onClick={handleBack}
            className="rounded px-6 py-2 text-sm"
          >
            Back
          </Button>
          <Button className="bg-emerald-700 text-white rounded px-6 py-2 text-sm hover:bg-emerald-800">
            Next
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
