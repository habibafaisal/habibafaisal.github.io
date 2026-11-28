// Short pieces shown on /thoughts, in this order. `heading` and `by` are optional.

export interface Thought {
  heading?: string;
  text: string;
  by?: string;
}

export const thoughts: Thought[] = [
  {
    heading: 'domino effect',
    text: 'i believe all the physical movements of the world are a consequence of mental movements, perpetrated at scale.',
  },
];
