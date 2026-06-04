export default function PageHeader() {
    return (
        <div id="pageheader-container" className="flex items-center justify-between p-4">
            <div id="pageheader-left" className="flex flex-col">
                <span id="page-title" text-3xl font-semibold text-teks>
                    Dashboard
                </span>
                <div id="breadcrumb-links" className="flex items-center font-medium space-x-2 mt-2">
                    <span id="breadcrumb-home" className="text-gray-500">
                        Dashboard
                    </span>
                    <span id="breadcrumb-separator" className="text-gray-500">
                        /
                    </span>
                    <span id="breadcrumb-current" className="text-gray-500">
                        Order List
                    </span>
                </div>
            </div>
            <div id="action-button">
                <button id="add-button" className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 ">
                    Add Button
                </button>
            </div>
        </div>
    );
}