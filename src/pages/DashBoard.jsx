import { useEffect, useState } from "react";
import LinkCard from "../components/LinkCard";
import CreateUrl from "../components/createUrl";

export default function Dashboard() {

    const [links, setLinks] = useState([]);
    const [page, setPage] = useState(0);
    const BASE_URL = import.meta.env.VITE_API_URL;

    const handleDelete = (shortUrl) => {
        setLinks(
            links.filter(link => link.shortCode !== shortUrl)
        );
    };

    const fetchLinks = async () => {
        const token = localStorage.getItem("token");

        const response = await fetch(
            `${BASE_URL}/api/url/my?page=${page}&pageSize=10`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();
        setLinks(data);
    };

    useEffect(() => {
        fetchLinks();
    }, [page]);

    return (
        <>
            <CreateUrl fetchLinks={fetchLinks} />

            {links.length < 1 ? (
                <h1>No link created</h1>
            ) : (
                links.map(link => (
                    <LinkCard
                        key={link.shortCode}
                        shortUrl={link.shortCode}
                        clicks={link.clickCount}
                        onDelete={handleDelete}
                    />
                ))
            )}

            <div className="mt-3">
                <button
                    className="btn btn-secondary me-2"
                    disabled={page === 0}
                    onClick={() => setPage(page - 1)}
                >
                    Previous
                </button>

                <button
                    className="btn btn-primary"
                    disabled={links.length < 10}
                    onClick={() => setPage(page + 1)}
                >
                    Next
                </button>
            </div>
        </>
    );
}