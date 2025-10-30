import { ReactNode } from "react"
import Header from "./header";
import Footer from "./footer";


type BaseLayoutProps = {
    children: ReactNode;
    disableHeader?: boolean;
    disableFooter?: boolean;
}

export default function BaseLayout ({children, disableFooter=false, disableHeader=false}: BaseLayoutProps) {
    return (
        <div className="w-full min-h-screen flex flex-col relative">
            {!disableHeader && <Header />}
            {children}
            {!disableFooter && <Footer />}
        </div>
    )
}