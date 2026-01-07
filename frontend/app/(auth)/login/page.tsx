'use client'

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Link from "next/link"

export default function LoginPage() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">

      {/* LEFT IMAGE SECTION */}
      <div className="hidden lg:block relative">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
          alt="Food background"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Text on image */}
        <div className="relative z-10 flex flex-col justify-center h-full px-12 text-white">
          <h1 className="text-4xl font-bold mb-4">
            Sarlahi Food 🍔
          </h1>
          <p className="text-lg max-w-md opacity-90">
            Order delicious food from nearby hotels and get it delivered fast.
          </p>
        </div>
      </div>

      {/* RIGHT LOGIN FORM */}
      <div className="flex items-center justify-center px-6">
        <Card className="w-full max-w-md shadow-2xl rounded-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold">
              Welcome Back
            </CardTitle>
            <CardDescription>
              Login to your account
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-5">
            <div className="space-y-2">
              <Label>Email</Label>
              <Input type="email" placeholder="you@email.com" />
            </div>

            <div className="space-y-2">
              <Label>Password</Label>
              <Input type="password" placeholder="••••••••" />
            </div>

            <Button className="w-full bg-green-600 hover:bg-green-700">
              Login
            </Button>

            <div className="flex justify-between text-sm text-gray-500">
              <Link href="/forgot" className="hover:underline">
                Forgot password?
              </Link>
              <Link
                href="/signup"
                className="text-green-600 hover:underline"
              >
                Create account
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
