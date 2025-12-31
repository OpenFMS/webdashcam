import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CONTENT } from "@/lib/content";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Sparkles } from "lucide-react";

// Schema for Waitlist Validation
const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Invalid email address." }),
  dashcamModel: z.string().optional(),
  painPoint: z.string().optional(),
  willingnessToPay: z.string().optional(),
});

export default function Contact() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      dashcamModel: "",
      painPoint: "",
      willingnessToPay: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log("Waitlist Submission:", values);
    toast.success("You're on the list! We'll notify you when early access opens.");
    form.reset();
  }

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
       {/* Background accent */}
       <div className="absolute inset-0 bg-primary/5 -skew-y-3 z-0 transform origin-top-left scale-110" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl mx-auto">
            {/* Waitlist Form (Centered) */}
            <Card className="border-primary/50 shadow-2xl shadow-primary/10 relative overflow-hidden bg-card/80 backdrop-blur-sm">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Sparkles size={100} />
                </div>
                <CardHeader className="text-center">
                    <div className="flex justify-center mb-4">
                        <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                            <Sparkles size={24} />
                        </div>
                    </div>
                    <CardTitle className="text-3xl">{CONTENT.contact.title}</CardTitle>
                    <CardDescription className="text-lg">{CONTENT.contact.description}</CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>{CONTENT.contact.form.name}</FormLabel>
                                        <FormControl>
                                            <Input placeholder="John Doe" {...field} />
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
                                        <FormLabel>{CONTENT.contact.form.email}</FormLabel>
                                        <FormControl>
                                            <Input placeholder="john@example.com" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            
                            {/* Validation Fields */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <FormField
                                    control={form.control}
                                    name="dashcamModel"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-xs text-muted-foreground">Dashcam Model (Optional)</FormLabel>
                                            <FormControl>
                                                <Input placeholder="e.g. Viofo A129" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="willingnessToPay"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-xs text-muted-foreground">Interest in Pro Features?</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select..." />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    <SelectItem value="free_only">I only want free features</SelectItem>
                                                    <SelectItem value="maybe_paid">Might pay for advanced analytics</SelectItem>
                                                    <SelectItem value="definitely_paid">I pay for dashcam software tools</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <FormField
                                control={form.control}
                                name="painPoint"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-xs text-muted-foreground">Biggest Frustration? (Optional)</FormLabel>
                                        <FormControl>
                                            <Textarea 
                                                placeholder="e.g. Installing codec packs is annoying..." 
                                                className="min-h-[80px]" 
                                                {...field} 
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <Button type="submit" className="w-full text-lg font-bold py-6 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">
                                {CONTENT.contact.form.submit}
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
      </div>
    </section>
  );
}
