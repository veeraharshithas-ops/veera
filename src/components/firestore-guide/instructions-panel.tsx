import { instructions, InstructionStep } from '@/lib/instructions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const CodeBadge = ({ type, value }: { type: string; value: string }) => {
  let variant: 'default' | 'secondary' | 'outline' = 'outline';
  if (type === 'collection') variant = 'default';
  if (type === 'document') variant = 'secondary';
  
  return <Badge variant={variant} className="font-mono">{value}</Badge>;
}

const InstructionCard = ({ step, index }: { step: InstructionStep; index: number }) => (
  <Card className="overflow-hidden animate-fade-in" style={{ animationDelay: `${index * 150}ms`, opacity: 0 }}>
    <CardHeader className="flex flex-row items-start gap-4">
      <div className="bg-primary/20 text-primary p-2 rounded-lg">
        <step.icon className="h-6 w-6" />
      </div>
      <div>
        <CardTitle className="font-headline">{step.title}</CardTitle>
        <CardDescription className="mt-1">{step.description}</CardDescription>
      </div>
    </CardHeader>
    {step.code && step.code.length > 0 && (
      <CardContent>
        <div className="bg-muted/50 p-4 rounded-md space-y-2">
            {step.code.map((c) => (
                <div key={c.id} className="flex justify-between items-center text-sm">
                    <p className="text-muted-foreground">{c.id}:</p>
                    <CodeBadge type={c.type} value={c.value} />
                </div>
            ))}
        </div>
      </CardContent>
    )}
  </Card>
);

const InstructionsPanel = () => {
  return (
    <section aria-labelledby="instructions-heading">
      <div className="flex flex-col gap-6">
        <div className="space-y-1">
          <h1 id="instructions-heading" className="text-3xl font-bold font-headline">How to Structure Your Data</h1>
          <p className="text-muted-foreground">Follow these steps to create a sample health tracker database in Firestore.</p>
        </div>
        {instructions.map((step, index) => (
          <InstructionCard key={step.title} step={step} index={index} />
        ))}
      </div>
    </section>
  );
};

export default InstructionsPanel;
