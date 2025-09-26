'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect, useRef } from 'react';
import { generateFormAction, type Field } from '@/app/actions';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { WandSparkles, Loader2, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import DynamicForm from './dynamic-form';

interface AiFormGeneratorProps {
    onFormGenerated: (fields: Field[], collectionName: string) => void;
}

const initialState = {
  fields: null,
  error: null,
  collectionName: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <WandSparkles className="mr-2 h-4 w-4" />
      )}
      Generate Form
    </Button>
  );
}

const AiFormGenerator = ({ onFormGenerated }: AiFormGeneratorProps) => {
  const [state, formAction] = useFormState(generateFormAction, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description: state.error,
      });
    }
    if (state.fields && state.collectionName) {
      toast({
        title: 'Form Generated!',
        description: 'Your new form is ready below.',
      });
      onFormGenerated(state.fields, state.collectionName);
      formRef.current?.reset();
    }
  }, [state, toast, onFormGenerated]);
  
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold">AI Form Generator</h3>
        <p className="text-sm text-muted-foreground">
          Describe the data you want to collect, and we'll generate the form for you.
        </p>
      </div>
      <form ref={formRef} action={formAction} className="space-y-4">
        <Textarea
          name="instructions"
          placeholder='e.g., "A medical history record with fields for condition, diagnosis date, and treatment plan."'
          rows={4}
          required
        />
        <SubmitButton />
      </form>
      {state.error && !state.fields && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}
    </div>
  );
};

export default AiFormGenerator;
