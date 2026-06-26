import localFont from 'next/font/local'

export const shabnam = localFont({
  src: [
    {
      path: '../assets/fonts/Shabnam-Thin.woff2',
      weight: '100',
      style: 'normal',
    },
    {
      path: '../assets/fonts/Shabnam-Light.woff2',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../assets/fonts/Shabnam.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../assets/fonts/Shabnam-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../assets/fonts/Shabnam-Bold.woff2',
      weight: '700',
      style: 'normal',
    }
  ],
  variable: '--font-shabnam', 
})