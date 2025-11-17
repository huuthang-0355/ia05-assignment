import { forwardRef } from "react";

const PhotoCard = forwardRef(({ photo, onClick }, ref) => {
    return (
        <div
            ref={ref}
            onClick={onClick}
            className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer transform transition hover:scale-105 hover:shadow-xl"
        >
            <img
                src={`https://picsum.photos/id/${photo.id}/300/200`}
                alt={photo.author}
                className="w-full h-48 object-cover"
                loading="lazy"
            />
            <div className="p-4">
                <p className="text-sm text-gray-500">Author</p>
                <h3 className="font-semibold text-lg truncate">
                    {photo.author}
                </h3>
            </div>
        </div>
    );
});

PhotoCard.displayName = "PhotoCard";

export default PhotoCard;
