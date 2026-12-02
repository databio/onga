// Subject ids (SIDs) for the browse pages, the keys curation/review.json uses.
import openQuestions from '../data/open-questions.json';

export const termSid = (ongaId: string) => `term:${ongaId}`;
export const slotSid = (name: string) => `slot:${name}`;

/** Review topics on curate.databio.org that list this SID (0 when none). */
export const openQuestionCount = (sid?: string) =>
  sid ? (openQuestions as Record<string, number>)[sid] || 0 : 0;
