import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
// Import từ thư mục components (đi ngược ra 1 cấp ../)
import PhotoCard from "../components/photo/PhotoCard";
import LoadingSpinner from "../components/common/LoadingSpinner";

const PhotoListPage = () => {
    const [photos, setPhotos] = useState([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const observer = useRef();
    const navigate = useNavigate();

    const fetchPhotos = async () => {
        setLoading(true);
        try {
            const response = await fetch(
                `https://picsum.photos/v2/list?page=${page}&limit=12`
            );
            const data = await response.json();

            if (data.length === 0) {
                setHasMore(false);
            } else {
                setPhotos((prev) => [...prev, ...data]);
            }
        } catch (error) {
            console.error("Error fetching photos:", error);
        }
        setLoading(false);
    };

    useEffect(() => {
        if (hasMore) fetchPhotos();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [page]);

    const lastPhotoElementRef = useCallback(
        (node) => {
            if (loading) return;
            if (observer.current) observer.current.disconnect();
            observer.current = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting && hasMore) {
                    setPage((prevPage) => prevPage + 1);
                }
            });
            if (node) observer.current.observe(node);
        },
        [loading, hasMore]
    );

    return (
        <div>
            {/* Grid Layout */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {photos.map((photo, index) => {
                    const isLastElement = photos.length === index + 1;
                    return (
                        <PhotoCard
                            key={`${photo.id}-${index}`}
                            photo={photo}
                            ref={isLastElement ? lastPhotoElementRef : null}
                            onClick={() => navigate(`/photos/${photo.id}`)}
                        />
                    );
                })}
            </div>

            {loading && <LoadingSpinner />}

            {!hasMore && (
                <p className="text-center p-4 text-gray-500">
                    Bạn đã xem hết danh sách ảnh!
                </p>
            )}
        </div>
    );
};

export default PhotoListPage;
