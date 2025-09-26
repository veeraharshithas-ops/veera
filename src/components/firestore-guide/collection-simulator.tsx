'use client';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Folder, FileText, Database, KeySquare, Type, CalendarIcon, Hash, ToggleLeft } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

type DbState = { [collection: string]: { [doc: string]: any } };

interface CollectionSimulatorProps {
  dbState: DbState;
}

const getIconForType = (type: string) => {
    switch (type) {
        case 'string': return <Type className="h-4 w-4 text-muted-foreground" />;
        case 'number': return <Hash className="h-4 w-4 text-muted-foreground" />;
        case 'date': return <CalendarIcon className="h-4 w-4 text-muted-foreground" />;
        case 'boolean': return <ToggleLeft className="h-4 w-4 text-muted-foreground" />;
        default: return <KeySquare className="h-4 w-4 text-muted-foreground" />;
    }
}

const DataEntry = ({ fieldKey, value }: { fieldKey: string, value: any }) => (
    <div className="flex items-center justify-between text-sm pl-4 pr-2 py-1.5 font-mono">
        <div className="flex items-center gap-2">
            {getIconForType(typeof value)}
            <span className="text-muted-foreground">{fieldKey}:</span>
        </div>
        <span className="text-foreground truncate">{String(value)}</span>
    </div>
);

const DocumentItem = ({ docId, docData }: { docId: string, docData: any }) => (
    <AccordionItem value={docId}>
        <AccordionTrigger className="font-mono text-sm hover:bg-muted/50 rounded-md px-2">
            <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-primary" />
                <span>{docId}</span>
            </div>
        </AccordionTrigger>
        <AccordionContent className="pt-1 pb-0">
            <div className="space-y-1 py-1 border-l-2 ml-4 pl-2">
                {docData.data && Object.entries(docData.data).map(([key, value]) => (
                    <DataEntry key={key} fieldKey={key} value={value} />
                ))}
                 {Object.entries(docData)
                    .filter(([key]) => key !== 'data')
                    .map(([collectionId, collectionData]) => (
                        <CollectionItem key={collectionId} collectionId={collectionId} collectionData={collectionData} />
                    ))}
            </div>
        </AccordionContent>
    </AccordionItem>
);

const CollectionItem = ({ collectionId, collectionData }: { collectionId: string, collectionData: any }) => (
     <Accordion type="multiple" className="w-full">
        <AccordionItem value={collectionId}>
            <AccordionTrigger className="font-mono text-sm hover:bg-muted/50 rounded-md px-2">
                <div className="flex items-center gap-2">
                    <Folder className="h-4 w-4 text-primary" />
                    <span>{collectionId}</span>
                </div>
            </AccordionTrigger>
            <AccordionContent className="pt-1 pb-0">
                <div className="border-l-2 ml-4 pl-2">
                    <Accordion type="multiple" className="w-full">
                        {Object.entries(collectionData).map(([docId, docData]) => (
                           <DocumentItem key={docId} docId={docId} docData={docData} />
                        ))}
                    </Accordion>
                </div>
            </AccordionContent>
        </AccordionItem>
    </Accordion>
);


const CollectionSimulator = ({ dbState }: CollectionSimulatorProps) => {
  const collections = Object.entries(dbState);

  if (collections.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-8 rounded-lg border-2 border-dashed">
        <Database className="h-10 w-10 text-muted-foreground mb-4" />
        <p className="text-muted-foreground font-medium">Your database is empty.</p>
        <p className="text-muted-foreground text-sm">Start by creating a collection.</p>
      </div>
    );
  }

  return (
    <div className="bg-muted/30 p-2 rounded-lg min-h-[200px]">
        <AnimatePresence>
            {collections.map(([collectionId, collectionData]) => (
                <motion.div
                    key={collectionId}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                >
                    <CollectionItem collectionId={collectionId} collectionData={collectionData} />
                </motion.div>
            ))}
        </AnimatePresence>
    </div>
  );
};

export default CollectionSimulator;
