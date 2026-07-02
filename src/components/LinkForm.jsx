

export default function LinkForm() {
    return (
        <form>
            <div className="mb-3">
                <label>Original URL</label>

                <input
                    type="text"
                    className="form-control"
                />
            </div>

            <button className="btn btn-success">
                Create Link
            </button>
        </form>
    )
}