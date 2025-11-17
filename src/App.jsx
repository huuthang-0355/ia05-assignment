import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PhotoList from "./pages/PhotoListPage";
import PhotoDetail from "./pages/PhotoDetailPage";

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-gray-100 text-gray-800 font-sans">
                {/* Header chung */}
                <header className="bg-white shadow-md p-4 sticky top-0 z-10">
                    <div className="container mx-auto">
                        <h1 className="text-2xl font-bold text-blue-600">
                            📸 Lorem Gallery
                        </h1>
                    </div>
                </header>

                {/* Nội dung chính */}
                <main className="container mx-auto p-4">
                    <Routes>
                        <Route path="/" element={<PhotoList />} />
                        <Route path="/photos" element={<PhotoList />} />
                        <Route path="/photos/:id" element={<PhotoDetail />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
