const PhotoInfoActions = ({ photo }) => {
    return (
        <div className="p-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                {/* Thông tin tác giả */}
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Tác phẩm #{photo.id}
                    </h1>
                    <p className="mt-1 text-gray-600 text-lg">
                        Nhiếp ảnh gia:{" "}
                        <span className="font-semibold text-blue-600">
                            {photo.author}
                        </span>
                    </p>
                    <p className="text-sm text-gray-400 mt-1">
                        Kích thước gốc: {photo.width} x {photo.height} px
                    </p>
                </div>

                {/* Các nút chức năng */}
                <div className="flex gap-3 flex-wrap">
                    <a
                        href={photo.download_url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition font-semibold"
                    >
                        {/* Icon SVG */}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                            />
                        </svg>
                        Mở ảnh gốc
                    </a>

                    <a
                        href={photo.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 bg-gray-800 text-white px-6 py-3 rounded-lg shadow hover:bg-gray-900 transition"
                    >
                        Xem nguồn Unsplash
                    </a>
                </div>
            </div>

            <div className="mt-6 border-t pt-6 text-gray-600 leading-relaxed">
                <h3 className="font-bold text-gray-800 mb-2">Mô tả</h3>
                <p>
                    Em ảnh này được chụp bởi thợ <strong>{photo.author}</strong>
                    .
                </p>
            </div>
        </div>
    );
};

export default PhotoInfoActions;
