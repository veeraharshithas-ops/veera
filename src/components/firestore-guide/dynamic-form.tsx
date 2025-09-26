'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { CalendarIcon, Check, Loader2 } from 'lucide-react';
import { format } from 'date-fns';
import { useState } from 'react';
import { Label } from '@/components/ui/label';

export type Field = {
  name: string;
  label: string;
  type: 'string' | 'number' | 'date' | 'boolean' | 'text';
  placeholder?: string;
  required?: boolean;
};

interface DynamicFormProps {
  fields: Field[];
  onSubmit: (data: any) => void;
  title: string;
  description: string;
  buttonText: string;
}

const DynamicForm = ({ fields, onSubmit, title, description, buttonText }: DynamicFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formSchema = z.object(
    fields.reduce((acc, field) => {
      let schema: z.ZodTypeAny;
      switch (field.type) {
        case 'string':
          schema = z.string({ required_error: `${field.label} is required.` });
          if (field.required) schema = schema.min(1, `${field.label} is required.`);
          break;
        case 'text':
           schema = z.string({ required_error: `${field.label} is required.` });
           if (field.required) schema = schema.min(1, `${field.label} is required.`);
           break;
        case 'number':
          schema = z.coerce.number({ invalid_type_error: 'Must be a number' });
          if (!field.required) schema = schema.optional();
          break;
        case 'date':
          schema = z.date({ required_error: 'A date is required.' });
          if (!field.required) schema = schema.optional();
          break;
        case 'boolean':
          schema = z.boolean().default(false);
          break;
        default:
          schema = z.any();
      }
      return { ...acc, [field.name]: schema };
    }, {})
  );

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: fields.reduce((acc, field) => ({
        ...acc,
        [field.name]: field.type === 'boolean' ? false : field.type === 'number' ? undefined : ''
    }), {})
  });

  const handleFormSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    // Format date objects to strings for simulation
    const processedValues = Object.fromEntries(
        Object.entries(values).map(([key, value]) => 
            value instanceof Date ? [key, format(value, 'yyyy-MM-dd')] : [key, value]
        )
    );
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay
    onSubmit(processedValues);
    setIsSubmitting(false);
    form.reset();
  };

  return (
    <div className="w-full">
      <div className="mb-4">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-6">
          {fields.map((field) => (
            <FormField
              key={field.name}
              control={form.control}
              name={field.name}
              render={({ field: formField }) => (
                <FormItem>
                  <FormLabel>{field.label}</FormLabel>
                  <FormControl>
                    {field.type === 'date' ? (
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant={'outline'}
                            className={cn(
                              'w-full justify-start text-left font-normal',
                              !formField.value && 'text-muted-foreground'
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {formField.value ? format(formField.value, 'PPP') : <span>Pick a date</span>}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={formField.value}
                            onSelect={formField.onChange}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    ) : field.type === 'boolean' ? (
                      <div className="flex items-center space-x-2 h-10">
                          <Switch
                              id={field.name}
                              checked={formField.value}
                              onCheckedChange={formField.onChange}
                          />
                          <Label htmlFor={field.name}>{formField.value ? 'Yes' : 'No'}</Label>
                      </div>
                    ) : field.type === 'text' ? (
                       <Textarea placeholder={field.placeholder} {...formField} />
                    ) : (
                      <Input type={field.type} placeholder={field.placeholder} {...formField} />
                    )}
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          ))}
          <Button type="submit" disabled={isSubmitting} className="bg-accent hover:bg-accent/90 text-accent-foreground w-full">
            {isSubmitting ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Check className="mr-2 h-4 w-4" />
            )}
            {buttonText}
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default DynamicForm;
