// Links worth keeping, shown on /bookmarks in this order. `by` is optional.

export interface Bookmark {
  title: string;
  href: string;
  by?: string;
}

export const bookmarks: Bookmark[] = [
  {
    title: 'how to be more ambitious: a tutorial for humans with models',
    href: 'https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/',
    by: 'felix rieseberg',
  },
  {
    title: 'hunger beats tenure: advice for junior engineers',
    href: 'https://felixrieseberg.com/hunger-beats-tenure-advice-for-junior-engineers/',
    by: 'felix rieseberg',
  },
];
