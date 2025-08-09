"use client"

import type React from "react"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import Image from "next/image"

export default function PackageDetailsDialog({
  children,
  title,
  img,
  desc,
  price,
}: {
  children: React.ReactNode
  title: string
  img: string
  desc: string
  price?: number
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-3">
          <div className="relative h-48 w-full overflow-hidden rounded-md">
            <Image
              src={img || "/placeholder.svg?height=192&width=640&query=package%20image"}
              alt={title}
              fill
              sizes="90vw"
              style={{ objectFit: "cover" }}
            />
          </div>
          <p className="text-sm text-muted-foreground">{desc}</p>
          {price ? <div className="text-sm font-semibold">From ৳{price}/night</div> : null}
        </div>
      </DialogContent>
    </Dialog>
  )
}
