import Link from "next/link"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
function Page() {
    return (
        <Card
        >
            <CardHeader>
                <CardTitle>ลูกค้า</CardTitle>
            </CardHeader>
            <CardContent>
                <Link href="/customers/client">Client Component</Link>
                <br />
                <Link href="/customers/server">Server Component</Link>
            </CardContent>
        </Card>
    )
}

export default Page;