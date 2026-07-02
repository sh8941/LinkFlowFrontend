import { useState } from "react";

export default function CreateUrl(props) {
    const [longUrl, setLongUrl] = useState("");
    const BASE_URL = import.meta.env.VITE_API_URL;

    const handleSubmit = async (e) => {
        e.preventDefault();

        const response = await fetch(`${BASE_URL}/api/url`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`
            },
            body: JSON.stringify({
                longUrl: longUrl
            })
        });

        const data = await response.json();
        console.log(data);

        await props.fetchLinks();

        setLongUrl("");
    };

    return (
        <div className="card mb-3">
            <div className="card-body">
                <h3>Create Short URL</h3>

                <form onSubmit={handleSubmit}>
                    <input
                        type="url"
                        className="form-control mb-3"
                        placeholder="Enter long URL"
                        value={longUrl}
                        onChange={(e) => setLongUrl(e.target.value)}
                        required
                    />

                    <button
                        type="submit"
                        className="btn btn-primary"
                    >
                        Shorten URL
                    </button>
                </form>
            </div>
        </div>
    );
}