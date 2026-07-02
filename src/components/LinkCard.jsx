import { useNavigate } from "react-router-dom";



export default function LinkCard(props) {
    const navigate = useNavigate();
    const BASE_URL = import.meta.env.VITE_API_URL;
    const shortUrl = `${BASE_URL}/api/url/` + props.shortUrl;
    const copyToClipboard = () => {
        navigator.clipboard.writeText(shortUrl);
    };

    const deleteUrl = async () => {
        const response = await fetch(`${BASE_URL}/api/url/` + props.shortUrl, {
            method: "DELETE",
            headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
        }
        );
        const message = await response.text();
        console.log(message);

        if (response.ok) {
            props.onDelete(props.shortUrl);
        }
    };


    return (
        <div className="card mb-3">
            <div className="card-body">
                <h5>{props.shortUrl}</h5>

                <button
                    className="btn btn-secondary me-2"
                    onClick={copyToClipboard}
                >
                    Copy
                </button>

                <p>clicks: {props.clicks}</p>

                <button className="btn btn-primary me-2" onClick={() => {navigate(`/analytics/${props.shortUrl}`)}}>
                    Analytics
                </button>

                <button className="btn btn-danger" onClick={() => deleteUrl()}>
                    Delete
                </button>
            </div>
        </div>
    )
}