import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
// Import component con
import LoadingSpinner from "../components/common/LoadingSpinner";
import BackButton from "../components/common/BackButton";
import PhotoDetailImage from "../components/photo/PhotoDetailImage";
import PhotoInfoActions from "../components/photo/PhotoInfoActions";

const PhotoDetailPage = () => {
    const { id } = useParams();
    const [photo, setPhoto] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPhotoDetail = async () => {
            try {
                const response = await fetch(
                    `https://picsum.photos/id/${id}/info`
                );
                if (!response.ok) throw new Error("Photo not found");
                const data = await response.json();
                setPhoto(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchPhotoDetail();
    }, [id]);

    if (loading)
        return (
            <div className="h-screen flex items-center justify-center">
                <LoadingSpinner />
            </div>
        );

    if (!photo)
        return <div className="text-center mt-10">Không tìm thấy ảnh.</div>;

    return (
        <div className="container mx-auto p-4">
            <BackButton label="Quay lại danh sách" />

            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <PhotoDetailImage url={photo.download_url} alt={photo.author} />
                <PhotoInfoActions photo={photo} />
            </div>
        </div>
    );
};

export default PhotoDetailPage;
