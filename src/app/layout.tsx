import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { DM_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Аренда Шатров в Актобе для Свадеб, Тоев и Мероприятий | Shater Aktobe',
  description: 'Shater Aktobe предлагает премиум шатры в аренду для свадеб, тоев, корпоративов и выездных мероприятий в Актобе. Полное оснащение под ключ, надежные конструкции и быстрый монтаж.',
  keywords: ["аренда шатров Актобе, шатер на свадьбу Актобе, аренда шатра на той, шатры для мероприятий Актобе, шатры в аренду Актобе, прокат шатров Актобе, шатры на корпоратив Актобе, организация мероприятий Актобе"],
  openGraph: {
    "title": "Аренда Шатров в Актобе | Shater Aktobe",
    "description": "Премиум шатры для свадеб, тоев и корпоративов в Актобе. Полный спектр услуг.",
    "url": "/",
    "siteName": "Shater Aktobe",
    "images": [
      {
        "url": "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EXX54yBtODqqFEY6IgJkf6LCG2/uploaded-1780325723140-g48v63p1.jpg",
        "alt": "Большой белый шатер для мероприятий"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Аренда Шатров в Актобе | Shater Aktobe",
    "description": "Премиум шатры для свадеб, тоев и корпоративов в Актобе. Полный спектр услуг.",
    "images": [
      "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EXX54yBtODqqFEY6IgJkf6LCG2/uploaded-1780325723140-g48v63p1.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${dmSans.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
