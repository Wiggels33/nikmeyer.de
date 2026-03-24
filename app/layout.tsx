import './styles/globals.css';
import MUIProvider from "./MUIProvider";
import {Metadata} from "next";

export const metadata: Metadata = {
    title      : 'Niklas Meyer – UX-Engineer & Developer aus Würzburg',
    description: 'Portfolio von Niklas Meyer – UX-Engineer und Entwickler aus Würzburg. Projekte, Lebenslauf und Kontaktmöglichkeiten.',
    metadataBase: new URL('https://nikmeyer.de'),
    openGraph: {
        title      : 'Niklas Meyer – UX-Engineer & Developer',
        description: 'Portfolio von Niklas Meyer – UX-Engineer und Entwickler aus Würzburg.',
        url        : 'https://nikmeyer.de',
        siteName   : 'Niklas Meyer',
        locale     : 'de_DE',
        type       : 'website',
    },
    twitter: {
        card : 'summary_large_image',
        title: 'Niklas Meyer – UX-Engineer & Developer',
        description: 'Portfolio von Niklas Meyer – UX-Engineer und Entwickler aus Würzburg.',
    },
    robots: {
        index : true,
        follow: true,
    },
    alternates: {
        canonical: 'https://nikmeyer.de',
    },
}

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode
}) {
    return (
        <html lang="de" suppressHydrationWarning>
        <body>
        <MUIProvider>{children}</MUIProvider>
        </body>
        </html>
    )
}
