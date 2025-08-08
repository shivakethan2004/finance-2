"use client"

import type React from "react"

interface PageProviderProps {
  children: React.ReactNode
}

export function PageProvider({ children }: PageProviderProps) {
  return <>{children}</>
}
