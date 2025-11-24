import Link from "next/link";

function NotFound() {
    return (
    <div className="flex flex-col items-center justify-center h-screen">
        <div className="flex flex-col max-w-screen-md bg-blue-200 p-4 space-y-4">
            <h1>404 - Page Not Found</h1>
            <p>The page you are looking for does not exist.</p>
            <Link
                href="/"
                className="w-full text-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition"
            >
                To Home
            </Link>
        </div>
        
    </div>
    );
}

export default NotFound;