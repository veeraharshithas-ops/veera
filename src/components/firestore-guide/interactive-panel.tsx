'use client';

import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import CollectionSimulator from './collection-simulator';
import DynamicForm, { type Field } from './dynamic-form';
import AiFormGenerator from './ai-form-generator';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, FolderPlus, FilePlus } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

type SimulationStep = 
  | 'start' 
  | 'users_created' 
  | 'user_doc_form' 
  | 'user_doc_created' 
  | 'health_collection_created'
  | 'health_doc_form'
  | 'health_doc_created'
  | 'ai_form';

const userFields: Field[] = [
    { name: 'fullName', label: 'Full Name', type: 'string', placeholder: 'Test User', required: true },
    { name: 'email', label: 'Email', type: 'string', placeholder: 'test@example.com', required: true },
];

const healthDataFields: Field[] = [
    { name: 'date', label: 'Date', type: 'date', required: true },
    { name: 'steps', label: 'Steps', type: 'number', placeholder: '8500', required: true },
    { name: 'caloriesBurned', label: 'Calories Burned', type: 'number', placeholder: '550', required: true },
    { name: 'sleepHours', label: 'Sleep Hours', type: 'number', placeholder: '7.5', required: true },
    { name: 'waterIntake', label: 'Water Intake (ml)', type: 'number', placeholder: '2000', required: true },
];

const InteractivePanel = () => {
  const [step, setStep] = useState<SimulationStep>('start');
  const [dbState, setDbState] = useState<any>({});
  const { toast } = useToast();

  const handleCreateUsers = () => {
    setDbState({ users: {} });
    setStep('users_created');
    toast({ title: 'Collection `users` created', description: 'Next, add a document for a user.' });
  };

  const handleShowUserForm = () => {
    setStep('user_doc_form');
  }

  const handleCreateUserDoc = (data: any) => {
    setDbState(prev => ({ ...prev, users: { ...prev.users, user123: { data } } }));
    setStep('user_doc_created');
    toast({ title: 'Document `user123` created', description: 'Now, create a sub-collection for health data.' });
  };
  
  const handleCreateHealthCollection = () => {
      setDbState(prev => ({...prev, users: {...prev.users, user123: {...prev.users.user123, dailyHealthData: {}}}}));
      setStep('health_collection_created');
      toast({ title: 'Sub-collection `dailyHealthData` created', description: 'Add your first daily entry.' });
  }

  const handleShowHealthForm = () => {
    setStep('health_doc_form');
  }

  const handleCreateHealthDoc = (data: any) => {
    const docId = `entry_${Date.now()}`;
    setDbState(prev => {
        const newState = JSON.parse(JSON.stringify(prev));
        newState.users.user123.dailyHealthData[docId] = { data };
        return newState;
    });
    setStep('health_doc_created');
    toast({ title: 'Health data document created', description: 'You can add more or move to the AI generator.' });
  }

  const handleAiFormGenerated = (fields: Field[], collectionName: string) => {
      setDbState(prev => {
          const newState = JSON.parse(JSON.stringify(prev));
          if (!newState.users.user123[collectionName]) {
            newState.users.user123[collectionName] = {};
          }
          return newState;
      });

      const handleAISubmit = (data:any) => {
        const docId = `ai_${Date.now()}`;
        setDbState(prev => {
            const newState = JSON.parse(JSON.stringify(prev));
            newState.users.user123[collectionName][docId] = { data };
            return newState;
        });
        toast({ title: `New document in \`${collectionName}\` created!`, description: 'The database structure has been updated.' });
      }

      setStep('ai_form');
      const aiComponent = <DynamicForm key="ai-form" fields={fields} onSubmit={handleAISubmit} title={`New ${collectionName} Entry`} description="Fill in the data for your generated structure." buttonText="Simulate Save" />;
      setCurrentView(aiComponent);
  }

  const handleStartAi = () => {
    setStep('ai_form');
    setCurrentView(<AiFormGenerator key="ai-generator" onFormGenerated={handleAiFormGenerated} />);
  }
  
  const [currentView, setCurrentView] = useState<React.ReactNode>(null);

  const renderStepContent = () => {
    switch(step) {
        case 'start':
            return <Button onClick={handleCreateUsers} className="bg-accent hover:bg-accent/90 text-accent-foreground"><FolderPlus className="mr-2 h-4 w-4" />Create `users` collection</Button>;
        case 'users_created':
             return <Button onClick={handleShowUserForm} className="bg-accent hover:bg-accent/90 text-accent-foreground"><FilePlus className="mr-2 h-4 w-4" />Create User Document</Button>;
        case 'user_doc_form':
            return <DynamicForm fields={userFields} onSubmit={handleCreateUserDoc} title="Create User Document" description="Add fields for a new document in the `users` collection." buttonText="Simulate Save" />;
        case 'user_doc_created':
            return <Button onClick={handleCreateHealthCollection} className="bg-accent hover:bg-accent/90 text-accent-foreground"><FolderPlus className="mr-2 h-4 w-4" />Create `dailyHealthData`</Button>;
        case 'health_collection_created':
            return <Button onClick={handleShowHealthForm} className="bg-accent hover:bg-accent/90 text-accent-foreground"><FilePlus className="mr-2 h-4 w-4" />Add Daily Entry</Button>;
        case 'health_doc_form':
            return <DynamicForm fields={healthDataFields} onSubmit={handleCreateHealthDoc} title="New Health Entry" description="Add a document to the `dailyHealthData` sub-collection." buttonText="Simulate Save" />;
        case 'health_doc_created':
        case 'ai_form':
             return currentView || <AiFormGenerator onFormGenerated={handleAiFormGenerated} />;
        default:
            return null;
    }
  }

  return (
    <section aria-labelledby="interactive-heading">
      <div className="flex flex-col gap-8">
        <Card className="sticky top-8">
          <CardHeader>
            <CardTitle className="font-headline">Firestore Simulator</CardTitle>
            <CardDescription>
              This is a visual representation of your database structure.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <CollectionSimulator dbState={dbState} />
          </CardContent>
        </Card>
        
        <Card>
            <CardContent className="p-6">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={step}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        {renderStepContent()}
                    </motion.div>
                </AnimatePresence>
            </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default InteractivePanel;
