import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Check, Loader2 } from "lucide-react";
import { SITE } from "@/lib/constants";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "./ui/form";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";

const formSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters."),
  email: z.string().trim().email("Please enter a valid email address."),
  message: z.string().trim().min(10, "Message must be at least 10 characters."),
  _gotcha: z.string().optional(),
});

type ContactFormValues = z.infer<typeof formSchema>;

export function ContactModal({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
      _gotcha: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    if (values._gotcha) return; // Spam honeypot tripped silently.
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    try {
      if (!SITE.formspreeEndpoint) {
        throw new Error("Contact form unavailable. Please use the email option below.");
      }

      const response = await fetch(SITE.formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          message: values.message,
        }),
      });

      if (!response.ok) {
        let message = "Something went wrong. Please try again or email me directly.";
        try {
          const data = (await response.json()) as {
            errors?: Array<{ message?: string }>;
            error?: string;
          };
          message = data.errors?.[0]?.message || data.error || message;
        } catch {
          // Keep default error copy when response is not JSON.
        }
        throw new Error(message);
      }

      setSubmitStatus("success");
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again or email me directly.",
      );
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    } finally {
      window.setTimeout(() => setCopyState("idle"), 2400);
    }
  };

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);
    if (!newOpen) {
      window.setTimeout(() => {
        setSubmitStatus("idle");
        setErrorMessage("");
        setCopyState("idle");
        form.reset();
      }, 250);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        {submitStatus === "success" ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="mb-4 rounded-full bg-primary/10 p-4 text-primary">
              <Check className="h-9 w-9" aria-hidden="true" />
            </div>
            <DialogTitle className="text-2xl font-bold">Message Sent!</DialogTitle>
            <DialogDescription className="mt-2 text-base text-muted-foreground">
              Thanks for reaching out. I'll get back to you as soon as possible.
            </DialogDescription>
            <Button className="mt-8 w-full rounded-full" onClick={() => handleOpenChange(false)}>
              Close
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Send me a message</DialogTitle>
              <DialogDescription>
                Fill out the form below to get in touch. I'll respond as soon as I can.
              </DialogDescription>
            </DialogHeader>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
                {/* Formspree spam honeypot */}
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                  {...form.register("_gotcha")}
                />

                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Your name"
                          autoComplete="name"
                          disabled={isSubmitting}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="you@company.com"
                          autoComplete="email"
                          disabled={isSubmitting}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Message</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Share a few details about the role, project, or collaboration..."
                          className="min-h-[120px] resize-none"
                          disabled={isSubmitting}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {submitStatus === "error" && (
                  <div
                    role="alert"
                    className="rounded-md bg-destructive/10 p-3 text-sm font-medium text-destructive"
                  >
                    {errorMessage}
                  </div>
                )}

                <div className="flex flex-col gap-3 pt-2">
                  <Button type="submit" disabled={isSubmitting} className="w-full rounded-full">
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                        Sending...
                      </>
                    ) : (
                      "Send Message"
                    )}
                  </Button>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="text-center text-xs text-muted-foreground transition-colors hover:text-foreground hover:underline"
                  >
                    {copyState === "copied"
                      ? "✓ Email copied to clipboard!"
                      : copyState === "error"
                        ? `Could not copy - email me at ${SITE.email}`
                        : "Or click here to copy my email address instead"}
                  </button>
                </div>
              </form>
            </Form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
