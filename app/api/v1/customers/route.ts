import type { NextRequest } from "next/server";

type Customer = {
    id: number;
    name: string;
    email: string;
    phone: string;
    createdAt: string;
};

const customers: Customer[] = [
    { id: 1, name: "Somchai Jaidee", email: "somchai@example.com", phone: "081-234-5678", createdAt: "2026-01-15T09:00:00Z" },
    { id: 2, name: "Suda Rakdee", email: "suda@example.com", phone: "082-345-6789", createdAt: "2026-02-03T10:30:00Z" },
    { id: 3, name: "Anan Sukjai", email: "anan@example.com", phone: "083-456-7890", createdAt: "2026-03-21T14:15:00Z" },
    { id: 4, name: "Malee Wongsa", email: "malee@example.com", phone: "084-567-8901", createdAt: "2026-04-08T08:45:00Z" },
    { id: 5, name: "Prasert Boonmee", email: "prasert@example.com", phone: "085-678-9012", createdAt: "2026-05-30T16:20:00Z" },
];

function toPositiveInt(value: string | null, fallback: number): number {
    const n = Number(value);
    return Number.isInteger(n) && n > 0 ? n : fallback;
}

export async function GET(request: NextRequest) {
    const { searchParams } = request.nextUrl;
    const search = searchParams.get("search")?.trim().toLowerCase() ?? "";
    const page = toPositiveInt(searchParams.get("page"), 1);
    const pageSize = Math.min(toPositiveInt(searchParams.get("pageSize"), 10), 100);

    const filtered = search
        ? customers.filter(
            (c) =>
                c.name.toLowerCase().includes(search) ||
                c.email.toLowerCase().includes(search),
        )
        : customers;

    const start = (page - 1) * pageSize;
    const items = filtered.slice(start, start + pageSize);

    return Response.json({
        items,
        page,
        pageSize,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / pageSize),
    });
}
