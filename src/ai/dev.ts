
import { config } from 'dotenv';
config();

import '@/ai/flows/generate-novel-asset-image.ts';
import '@/ai/flows/check-lore-consistency.ts';
import '@/ai/flows/generate-novel-structure-flow.ts';
