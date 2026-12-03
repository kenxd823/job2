import Link from "next/link"

function Page() {
    return (
        <ul>
            <li><Link href="/customers/server">SSR</Link></li>
            <li><Link href="/customers/client">CSR</Link></li>
        </ul>
    )
}

export default Page;