"use client"

import * as React from "react"
import { Controller, type Control, type FieldValues, type Path, type ControllerRenderProps } from "react-hook-form"
import { cn } from "@/lib/utils"

type FormProps = React.FormHTMLAttributes<HTMLFormElement>

export function Form({ className, ...props }: FormProps) {
  return <form className={cn(className)} {...props} />
}

interface FormFieldProps<T extends FieldValues, Name extends Path<T>> {
  control: Control<T>
  name: Name
  render: (field: ControllerRenderProps<T, Name>) => React.ReactNode
}

export function FormField<T extends FieldValues, Name extends Path<T>>({
  control,
  name,
  render,
}: FormFieldProps<T, Name>) {
  return <Controller control={control} name={name} render={({ field }) => <>{render(field)}</>} />
}

interface FormItemProps {
  className?: string
  children: React.ReactNode
}

export function FormItem({ className, children }: FormItemProps) {
  return <div className={cn("space-y-2", className)}>{children}</div>
}

interface FormLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  children: React.ReactNode
}

export function FormLabel({ className, children, ...props }: FormLabelProps) {
  return (
    <label className={cn("form-label", className)} {...props}>
      {children}
    </label>
  )
}

interface FormControlProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

export function FormControl({ className, children, ...props }: FormControlProps) {
  return (
    <div className={cn("w-full", className)} {...props}>
      {children}
    </div>
  )
}

interface FormMessageProps {
  children?: React.ReactNode
}

export function FormMessage({ children }: FormMessageProps) {
  if (!children) {
    return null
  }

  return <p className="text-sm text-red-600">{children}</p>
}
