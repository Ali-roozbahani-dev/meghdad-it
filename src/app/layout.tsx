import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from 'react-hot-toast';
import Providers from './providers'
import { DirectionProvider } from '@/components/ui/direction';
import { shabnam } from './fonts';



export const metadata : Metadata = {
  title: "فروشگاه اینترنتی مقداد آی تی | خرید لپ تاپ، قطعات کامپیوتر و تجهیزات دیجیتال",
  description:
    "خرید آنلاین انواع لپ تاپ، قطعات کامپیوتر، تجهیزات شبکه، لوازم جانبی و محصولات دیجیتال با قیمت مناسب، ارسال سریع و ضمانت اصالت کالا از فروشگاه مقداد آی تی.",
  keywords: [
    "مقداد آی تی",
    "فروشگاه اینترنتی",
    "خرید لپ تاپ",
    "قطعات کامپیوتر",
    "تجهیزات شبکه",
    "لوازم جانبی کامپیوتر",
    "خرید آنلاین"
  ],
};

export default function RootLayout({ children }: Readonly<{children: React.ReactNode;}>) {
  return (
    <html
      lang="fa"
      dir="rtl"  
      className={shabnam.variable}    
    >
      <body className={shabnam.className}>
        <Toaster />            
          <Providers>        
            <DirectionProvider dir="rtl">
              {children}
            </DirectionProvider>           
          </Providers>        
      </body>
    </html>
  );
}
