"use client"
import React from 'react'

export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-blue-50">
      {/* Spinner */}
      <div className="w-16 h-16 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>

      {/* Text */}
      <span className="ml-4 text-teal-700 font-semibold text-lg">
        Loading...
      </span>
    </div>
  )
}
