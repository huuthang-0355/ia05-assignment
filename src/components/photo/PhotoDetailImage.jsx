const PhotoDetailImage = ({ url, alt }) => {
    return (
        <div className="bg-gray-100 p-4 flex justify-center items-center">
            <img
                src={url}
                alt={alt}
                className="max-h-[70vh] w-auto object-contain shadow-lg rounded"
            />
        </div>
    );
};

export default PhotoDetailImage;
