import type { LucideIcon } from 'lucide-react';
import { Folder, FileText, Database, WandSparkles } from 'lucide-react';

export interface InstructionStep {
  title: string;
  description: string;
  icon: LucideIcon;
  code?: {
    id: string;
    type: 'collection' | 'document' | 'field';
    value: string;
  }[];
}

export const instructions: InstructionStep[] = [
  {
    title: '1. Create the `users` collection',
    icon: Folder,
    description: 'In Firestore, collections hold your documents. Think of them as folders. First, create a collection called `users` to store all your user data.',
    code: [{ id: 'Collection ID', type: 'collection', value: 'users' }],
  },
  {
    title: '2. Create a user document',
    icon: FileText,
    description: 'Documents are the individual records within a collection. Each document has a unique ID. Let\'s create one for a sample user, `user123`, with their basic information.',
    code: [
        { id: 'Document ID', type: 'document', value: 'user123' },
        { id: 'email', type: 'field', value: 'string' },
        { id: 'fullName', type: 'field', value: 'string' },
    ],
  },
  {
    title: '3. Create the `dailyHealthData` sub-collection',
    icon: Folder,
    description: 'Firestore allows you to nest collections inside documents. This is great for organizing related data. We\'ll create a sub-collection under our user to hold their daily health logs.',
    code: [{ id: 'Collection ID', type: 'collection', value: 'dailyHealthData' }],
  },
  {
    title: '4. Add a daily data entry',
    icon: FileText,
    description: 'Finally, add a new document to the `dailyHealthData` sub-collection. This document will represent one day of health tracking for the user.',
    code: [
        { id: 'Document ID', type: 'document', value: '(auto-id)' },
        { id: 'date', type: 'field', value: 'string' },
        { id: 'steps', type: 'field', value: 'number' },
        { id: 'caloriesBurned', type: 'field', value: 'number' },
        { id: 'sleepHours', type: 'field', value: 'number' },
        { id: 'waterIntake', type: 'field', value: 'number' },
    ],
  },
  {
    title: '5. Generate your own structure!',
    icon: WandSparkles,
    description: 'You\'ve learned the basics. Now, use the AI-powered tool to define your own data structures. For example, try asking it to "create a medical history record with fields for condition, diagnosis date, and treatment plan".',
    code: [],
  }
];
