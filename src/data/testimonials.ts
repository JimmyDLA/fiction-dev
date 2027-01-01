/**
 * Client testimonials.
 *
 * PLACEHOLDERS — replace with real quotes, names, and roles before launch.
 * Never publish invented client names, quotes, or results as if they were real.
 *
 * To add a testimonial, copy an object and set `placeholder: false`.
 */

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  placeholder: boolean;
};

export const testimonials: Testimonial[] = [
  {
    id: 'placeholder-1',
    quote:
      '[Placeholder] Paste a real client quote here. Keep the original wording, and only publish it with permission.',
    name: '[Placeholder] Client name',
    role: '[Placeholder] Role',
    company: '[Placeholder] Company',
    placeholder: true,
  },
  {
    id: 'placeholder-2',
    quote:
      '[Placeholder] A second quote about communication, delivery, or the finished product. Replace this before sharing the site widely.',
    name: '[Placeholder] Client name',
    role: '[Placeholder] Role',
    company: '[Placeholder] Company',
    placeholder: true,
  },
  {
    id: 'placeholder-3',
    quote:
      '[Placeholder] Optional third quote. Delete any unused placeholder cards from this file.',
    name: '[Placeholder] Client name',
    role: '[Placeholder] Role',
    company: '[Placeholder] Company',
    placeholder: true,
  },
];
