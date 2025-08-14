
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Mail, CircleCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const contactFormSchema = z.object({
  fullName: z.string().min(2, { message: 'Full Name is required' }),
  email: z.string().email({ message: 'Valid email is required' }),
  company: z.string().min(2, { message: 'Company/Organization is required' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters' }),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const ContactPage = () => {
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const { toast } = useToast();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: '',
      email: '',
      company: '',
      message: '',
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setSubmitting(true);
    try {
      const response = await fetch('http://localhost:3010/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      const result = await response.json();

      if (response.ok) {
        setSuccess(true);
        form.reset();
        toast({
          title: "Message sent",
          description: "We've received your message and will get back to you soon.",
          variant: "default",
        });
      } else {
        toast({
          title: "Error",
          description: result.error || "Failed to send your message. Please try again later.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Error submitting contact form:', error);
      toast({
        title: "Error",
        description: "Failed to send your message. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-platinum py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold mb-4 text-oxford-blue">Contact Us</h1>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Have questions, feedback, or need assistance? Our team is here to help.
              Reach out to us through the form below.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-10">
            <div className="bg-oxford-blue text-platinum p-5">
              <h2 className="text-xl font-semibold">Send Us a Message</h2>
              <p className="text-sm mt-1">
                Fill out the form below and we'll get back to you as soon as possible.
              </p>
            </div>

            <div className="p-6">
              {success ? (
                <div className="text-center py-6">
                  <CircleCheck className="h-16 w-16 mx-auto mb-4 text-green-600" />
                  <h3 className="text-xl font-medium text-oxford-blue mb-2">Message Sent Successfully</h3>
                  <p className="mb-6 text-gray-700 max-w-md mx-auto">
                    Thank you for reaching out. We've received your message and will get back to you shortly.
                  </p>
                  <Button 
                    onClick={() => setSuccess(false)}
                    className="bg-oxford-blue hover:bg-oxford-blue/90"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="fullName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-oxford-blue font-medium">Full Name</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Enter your full name" 
                                {...field} 
                                className="border-gray-300"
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
                            <FormLabel className="text-oxford-blue font-medium">Email Address</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Enter your email address" 
                                type="email"
                                {...field} 
                                className="border-gray-300"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="company"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-oxford-blue font-medium">Company/Organization</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter your company or organization" 
                              {...field} 
                              className="border-gray-300"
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
                          <FormLabel className="text-oxford-blue font-medium">Message</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Enter your message here..." 
                              {...field} 
                              className="border-gray-300 min-h-[150px]"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="text-right">
                      <Button 
                        type="submit" 
                        className="bg-charger-yellow hover:bg-charger-yellow/90 text-black min-w-[150px]"
                        disabled={submitting}
                      >
                        {submitting ? 'Sending...' : 'Send Message'}
                      </Button>
                    </div>
                  </form>
                </Form>
              )}
            </div>
          </div>

          <div className="bg-oxford-blue text-platinum p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-3">Emergency Support</h3>
            <p className="mb-4">
              For immediate assistance during a disaster situation, please use our SOS feature or contact emergency services directly.
            </p>
            <div className="flex justify-center">
              <Button className="bg-charger-yellow hover:bg-charger-yellow/90 text-black" asChild>
                <a href="/sos">Access Emergency SOS</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
