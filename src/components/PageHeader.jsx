import React from 'react';

export default function PageHeader({ title, breadcrumb, children }) {
    return (
        <div id="pageheader-container" className="flex items-center justify-between p-4">
            <div id="pageheader-left" className="flex flex-col">
                <span id="page-title" className="text-3xl font-semibold text-gray-800">
                    {title || "Dashboard"}
                </span>

                <div id="breadcrumb-links" className="flex items-center font-medium space-x-2 mt-2">
                    {/* 2. Gunakan logic untuk menampilkan breadcrumb dinamis */}
                    {Array.isArray(breadcrumb) ? (
                        breadcrumb.map((item, index) => (
                            <React.Fragment key={index}>
                                <span className="text-gray-500">{item}</span>
                                {index < breadcrumb.length - 1 && (
                                    <span className="text-gray-500">/</span>
                                )}
                            </React.Fragment>
                        ))
                    ) : (
                        <span className="text-gray-500">{breadcrumb || "Dashboard"}</span>
                    )}
                </div>
            </div>
            <div id="action-button">
                {children || (
                    <button id="add-button" className="bg-hijau text-white px-4 py-2 rounded-md hover:bg-green-700">
                        Add Data
                    </button>
                )}
            </div>
        </div>
    );
}