const BASE_URL = import.meta.env.VITE_API_URL;

export async function getMyUrls(token) {
    const response = await fetch(
    `${BASE_URL}/my?page=0&pageSize=10`,
    {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    if (!response.ok) {
        throw new Error("Failed to fetch URLs");
    }

    const data = await response.json();
    
    console.log(data);
    
    return urls;
}