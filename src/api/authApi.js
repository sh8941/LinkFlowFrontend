const BASE_URL = import.meta.env.VITE_API_URL;

export async function login(username, password) {
    const response = await fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username,
            password
        })
    });

    if (!response.ok) {
        throw new Error("Login failed");
    }

    const data = await response.json();
    const token = data.token;

    console.log(data);
    
    return token;
}