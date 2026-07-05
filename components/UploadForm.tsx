"use client"

import { useMemo } from "react"
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { FileText, ImageIcon } from "lucide-react"
import { UploadSchema, voiceValues } from "@/lib/zod"
import { BookUploadFormValues } from "@/types"
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form"

const voiceGroups = [
  {
    label: "Male Voices",
    voices: [
      { value: "dave", name: "Dave", description: "Male, casual & easy-going" },
      { value: "daniel", name: "Daniel", description: "Male, authoritative but warm" },
      { value: "chris", name: "Chris", description: "Male, casual & cozy-going" },
    ],
  },
  {
    label: "Female Voices",
    voices: [
      { value: "rachel", name: "Rachel", description: "Young female, American, calm & clear" },
      { value: "sarah", name: "Sarah", description: "Young female, American, soft & approachable" },
    ],
  },
]

const UploadForm = () => {
  const form = useForm<BookUploadFormValues>({
    resolver: zodResolver(UploadSchema),
    defaultValues: {
      pdfFile: undefined,
      coverImage: undefined,
      title: "",
      author: "",
      voice: "dave",
    },
    mode: "onTouched",
  })

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = form

  const pdfFile = watch("pdfFile")
  const coverImage = watch("coverImage")

  const voiceValue = watch("voice")

  const voiceOptions = useMemo(
    () =>
      voiceGroups.flatMap((group) =>
        group.voices.map((voice) => ({
          group: group.label,
          ...voice,
        }))
      ),
    []
  )

  const onSubmit = async (values: BookUploadFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 800))
    console.log("Book upload values:", values)
  }

  return (
    <div className="new-book-wrapper">
      <Form className="space-y-8" onSubmit={handleSubmit(onSubmit)} noValidate>
        <FormItem>
          <FormLabel>PDF file upload</FormLabel>
          <FormField
            control={control}
            name="pdfFile"
            render={({ field }) => (
              <div
                className={`upload-dropzone border border-dashed border-[#cbb29b] ${pdfFile ? "upload-dropzone-uploaded" : ""}`}
                onClick={() => document.getElementById("pdf-upload-input")?.click()}
              >
                <FileText className="upload-dropzone-icon" />
                {pdfFile ? (
                  <div className="space-y-2 text-center">
                    <p className="upload-dropzone-text">{pdfFile.name}</p>
                    <button
                      type="button"
                      className="upload-dropzone-remove"
                      onClick={(event) => {
                        event.stopPropagation()
                        field.onChange(undefined)
                      }}
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  <>
                    <p className="upload-dropzone-text">Click to upload PDF</p>
                    <p className="upload-dropzone-hint">PDF file (max 50MB)</p>
                  </>
                )}
                <input
                  id="pdf-upload-input"
                  type="file"
                  accept="application/pdf"
                  className="hidden"
                  onChange={(event) => {
                    const file = event.target.files?.[0]
                    field.onChange(file)
                  }}
                />
              </div>
            )}
          />
          <FormMessage>{errors.pdfFile?.message}</FormMessage>
        </FormItem>

        <FormItem>
          <FormLabel>Cover image upload</FormLabel>
          <FormField
            control={control}
            name="coverImage"
            render={({ field }) => (
              <div
                className={`upload-dropzone border border-dashed border-[#cbb29b] ${coverImage ? "upload-dropzone-uploaded" : ""}`}
                onClick={() => document.getElementById("cover-upload-input")?.click()}
              >
                <ImageIcon className="upload-dropzone-icon" />
                {coverImage ? (
                  <div className="space-y-2 text-center">
                    <p className="upload-dropzone-text">{coverImage.name}</p>
                    <button
                      type="button"
                      className="upload-dropzone-remove"
                      onClick={(event) => {
                        event.stopPropagation()
                        field.onChange(undefined)
                      }}
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  <>
                    <p className="upload-dropzone-text">Click to upload cover image</p>
                    <p className="upload-dropzone-hint">Leave empty to auto-generate from PDF</p>
                  </>
                )}
                <input
                  id="cover-upload-input"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(event) => {
                    const file = event.target.files?.[0]
                    field.onChange(file)
                  }}
                />
              </div>
            )}
          />
          <FormMessage>{errors.coverImage?.message}</FormMessage>
        </FormItem>

        <FormItem>
          <FormLabel htmlFor="title">Title</FormLabel>
          <FormControl>
            <input
              id="title"
              type="text"
              placeholder="ex: Rich Dad Poor Dad"
              className="form-input"
              {...register("title")}
            />
          </FormControl>
          <FormMessage>{errors.title?.message}</FormMessage>
        </FormItem>

        <FormItem>
          <FormLabel htmlFor="author">Author Name</FormLabel>
          <FormControl>
            <input
              id="author"
              type="text"
              placeholder="ex: Robert Kiyosaki"
              className="form-input"
              {...register("author")}
            />
          </FormControl>
          <FormMessage>{errors.author?.message}</FormMessage>
        </FormItem>

        <FormItem>
          <FormLabel>Choose Assistant Voice</FormLabel>
          <div className="space-y-4">
            {voiceGroups.map((group) => (
              <div key={group.label} className="space-y-3">
                <p className="text-base font-medium text-[#3d485e]">{group.label}</p>
                <div className="voice-selector-options">
                  {group.voices.map((voice) => {
                    const selected = voiceValue === voice.value
                    return (
                      <button
                        key={voice.value}
                        type="button"
                        className={`voice-selector-option ${selected ? "voice-selector-option-selected" : "voice-selector-option-default"}`}
                        onClick={() => setValue("voice", voice.value as typeof voiceValues[number], { shouldValidate: true })}
                      >
                        <div className="text-left">
                          <p className="font-semibold text-[#212a3b]">{voice.name}</p>
                          <p className="text-sm text-[#5a5a5a]">{voice.description}</p>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
          <input type="hidden" {...register("voice")}></input>
          <FormMessage>{errors.voice?.message}</FormMessage>
        </FormItem>

        <button className="form-btn" type="submit" disabled={isSubmitting}>
          Begin Synthesis
        </button>
      </Form>

      {isSubmitting ? (
        <div className="loading-wrapper">
          <div className="loading-shadow-wrapper">
            <div className="loading-shadow">
              <div className="loading-animation">
                <div className="w-14 h-14 border-4 border-[#663820] border-t-transparent rounded-full animate-spin" />
              </div>
              <div className="loading-title">Processing your book</div>
              <div className="loading-progress">
                <div className="loading-progress-item">
                  <span className="loading-progress-status" />
                  <span>Uploading files</span>
                </div>
                <div className="loading-progress-item">
                  <span className="loading-progress-status" />
                  <span>Generating voice assistant</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export default UploadForm
