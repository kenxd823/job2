import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarHeader,
    SidebarInset,
    SidebarProvider,
} from "@/components/ui/sidebar"
import { SectionCards } from "./content"
import { AppSidebar } from "./sidebar"
import { Header } from "./header"
import { Footer } from "./footer"
export function Page() {  
    return (
        <SidebarProvider>
            <AppSidebar/>
            <SidebarInset>
                <Header />
                <main className="flex-1 @container/main">

                        
                    
                    <SectionCards/>
                </main>
                <Footer/>
            </SidebarInset>
        </SidebarProvider>        
    )
}
export default Page