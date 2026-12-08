import Link from "next/link"
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarProvider } from "@/components/ui/sidebar"

export function AppSidebar() {
    return (
     <Sidebar>
      <SidebarHeader>
       <div className="flex items-center justify-between p-4">
        <h1 className="text-lg font-bold">Ken</h1>    
       </div>
      </SidebarHeader>
      <SidebarContent>  
        <SidebarGroup>
          <SidebarGroupLabel>เมนู</SidebarGroupLabel>
          <Link href="/" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">หน้าแรก</Link>
          <Link href="/portfolio" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Portfolio</Link>
          <Link href="/contact" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Contact</Link>
          <Link href="/button-component" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">button-component</Link>
           <Link href="/customers" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">customers</Link>
        </SidebarGroup>
      </SidebarContent>
     </Sidebar>
    )
}

