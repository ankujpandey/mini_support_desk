export async function apiFetch<T>(
    path: string,
    options?: RequestInit
): Promise<T> {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}${path}`,
        {
            headers: {
                'Content-Type': 'application/json'
            },
            ...options
        }
    );

    const data = await res.json();
    
    if (!res.ok) {
        throw data;
    }
    
    return data;
}  