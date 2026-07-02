import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function AnalyticsPage() {
    const { shortCode } = useParams();
    const BASE_URL = import.meta.env.VITE_API_URL;

    const [clicks, setClicks] = useState([]);

    useEffect(() => {
        const fetchAnalytics = async () => {
            const response = await fetch(
                `${BASE_URL}/clicks/${shortCode}`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );

            const data = await response.json();
            setClicks(data);
        };

        fetchAnalytics();
    }, [shortCode]);

    return (
        <div className="container mt-4">
            <h2>Analytics for {shortCode}</h2>

            {clicks.length === 0 ? (
                <p>No clicks recorded.</p>
            ) : (
                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th>Time</th>
                            <th>IP Address</th>
                            <th>User Agent</th>
                            <th>Referer</th>
                        </tr>
                    </thead>
                    <tbody>
                        {clicks.map((click, index) => (
                            <tr key={index}>
                                <td>
                                    {new Date(
                                        click.clickedAt
                                    ).toLocaleString()}
                                </td>
                                <td>{click.ipAddress}</td>
                                <td>{click.userAgent}</td>
                                <td>{click.referer || "-"}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}