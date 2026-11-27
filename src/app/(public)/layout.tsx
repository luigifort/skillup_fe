// Questo layout verrà condiviso da tutte le pagine appartenenti al gruppo (public).


import PublicFooter from "@/components/layout/PublicFooter";
import PublicHeader from "@/components/layout/PublicHeader";

export default function PublicLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <PublicHeader />
            <main>{children}</main>
            <PublicFooter />
        </>
    );
}
