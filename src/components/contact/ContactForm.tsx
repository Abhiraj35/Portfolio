'use client';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { contactConfig } from '@/config/Contact';
import * as z from 'zod';

import SendIcon from '../svgs/SendIcon';

const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, {
      message: 'Name must be at least 2 characters.',
    })
    .max(100, {
      message: 'Name must not exceed 100 characters.',
    }),
  email: z
    .string()
    .email({
      message: 'Please enter a valid email address.',
    })
    .max(120, {
      message: 'Email must not exceed 120 characters.',
    }),
  message: z
    .string()
    .min(10, {
      message: 'Message must be at least 10 characters.',
    })
    .max(1000, {
      message: 'Message must not exceed 1000 characters.',
    }),
  company: z.string().optional(),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

type ContactApiResponse = {
  error?: string;
  message?: string;
  retryAfter?: number;
};

function getRateLimitMessage(retryAfter?: number) {
  if (!retryAfter) {
    return 'You have sent a few messages recently. Please wait a bit before trying again.';
  }

  const minutes = Math.ceil(retryAfter / 60);
  return `You have sent a few messages recently. Please try again in about ${minutes} minute${minutes === 1 ? '' : 's'}.`;
}

export default function ContactForm() {
  const [feedback, setFeedback] = useState<{
    message: string;
    error: boolean;
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
      company: '',
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setFeedback(null);
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = (await response
        .json()
        .catch(() => ({}))) as ContactApiResponse;

      if (response.ok) {
        setFeedback({
          message: result.message || contactConfig.form.successMessage,
          error: false,
        });
        form.reset();
      } else {
        setFeedback({
          error: true,
          message:
            response.status === 429
              ? getRateLimitMessage(result.retryAfter)
              : result.error || contactConfig.form.errorMessage,
        });
      }
    } catch {
      setFeedback({ message: contactConfig.form.errorMessage, error: true });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        noValidate
        onChange={() => feedback && setFeedback(null)}
        className="mt-8 space-y-6 border-t pt-8"
      >
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
          {...form.register('company')}
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name *</FormLabel>
                <FormControl>
                  <Input
                    autoComplete="name"
                    required
                    className="h-11"
                    placeholder="Your full name"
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
                <FormLabel>Email *</FormLabel>
                <FormControl>
                  <Input
                    placeholder="your.email@example.com"
                    type="email"
                    autoComplete="email"
                    required
                    className="h-11"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Message *</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Tell me about your project or just say hello..."
                  required
                  className="min-h-40 resize-y"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className="h-11 w-full sm:w-fit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending your message...
            </>
          ) : (
            <>
              <SendIcon className="h-4 w-4" />
              Send Message
            </>
          )}
        </Button>
        {feedback && (
          <p
            role={feedback.error ? 'alert' : 'status'}
            className={
              feedback.error
                ? 'text-sm text-destructive'
                : 'text-sm font-medium'
            }
          >
            {feedback.message}
          </p>
        )}
      </form>
    </Form>
  );
}
