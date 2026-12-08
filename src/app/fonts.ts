import { Noto_Sans } from 'next/font/google';

// Bundle the variable font at build time; browsers load it from our own origin.
export const notoSans = Noto_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: 'variable',
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-noto-sans',
  preload: true,
});
