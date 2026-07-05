import z from "zod"

export const voiceValues = ["dave", "daniel", "chris", "rachel", "sarah"] as const

export const UploadSchema = z.object({
  pdfFile: z
    .instanceof(File, { message: "A PDF file is required." })
    .refine((file) => file.type === "application/pdf", {
      message: "File must be a PDF.",
    })
    .refine((file) => file.size <= 50 * 1024 * 1024, {
      message: "PDF file must be 50MB or smaller.",
    }),
  coverImage: z
    .instanceof(File, { message: "Cover image must be a valid image file." })
    .refine((file) => file.type.startsWith("image/"), {
      message: "Cover image must be an image.",
    })
    .optional(),
  title: z.string().min(1, "Title is required."),
  author: z.string().min(1, "Author name is required."),
  voice: z.enum(voiceValues, { errorMap: () => ({ message: "Please choose a voice." }) }),
})
