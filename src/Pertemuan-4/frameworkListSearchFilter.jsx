import React, { useState } from "react";
import frameworkData from "./framework.json";

export default function FrameworkListSearchFilter() {
    // const [searchTerm, setSearchTerm] = useState("");
    // const [selectedTag, setSelectedTag] = useState("");

    const [dataForm, setDataForm] = useState({
        searchTerm: "",
        selectedTag: "",
        /*Tambah state lain beserta default value*/
    });

    const handleChange = (evt) => {
        const { name, value } = evt.target;
        setDataForm({
            ...dataForm,
            [name]: value,
        });
    };

    const _searchTerm = dataForm.searchTerm.toLowerCase();
    const _selectedTag = dataForm.selectedTag;
    const filteredFrameworks = frameworkData.filter((framework) => {

        const matchesSearch = framework.name
            .toLowerCase()
            .includes(_searchTerm) ||
            framework.description
                .toLowerCase()
                .includes(_searchTerm);
        const matchesTag = _selectedTag ? framework.tags.includes(_selectedTag) : true;

        return matchesSearch && matchesTag;
    });

    const allTags = [
        ...new Set(frameworkData.flatMap((framework) => framework.tags)),
    ];

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <div className="max-w-md mx-auto">
                <input
                    type="text"
                    name="searchTerm"
                    value={dataForm.searchTerm}
                    onChange={handleChange}
                    placeholder="Search framework..."
                    className="w-full p-2 border border-gray-300 rounded mb-4"
                />

                <select
                    name="selectedTag"
                    value={dataForm.selectedTag}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded mb-4"
                >

                    <option value="">All Tags</option>
                    {allTags.map((tag, index) => (
                        <option key={index} value={tag}>
                            {tag}
                        </option>
                    ))}
                </select>

                <div className="grid gap-4">
                    {filteredFrameworks.map((item) => (
                        <div key={item.id} className="border p-4 rounded-lg shadow-sm bg-white">
                            <h2 className="text-lg font-bold text-gray-800">{item.name}</h2>
                            <p className="text-sm text-gray-600 mb-1">{item.description}</p>

                            <div className="text-xs text-gray-500">
                                Developed by: <span className="font-bold text-gray-700">{item.details.developer}</span>
                                <span> ({item.details.releaseYear})</span>
                            </div>

                            <div className="mt-1 mb-3">
                                <a href={item.details.officialWebsite} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-500 hover:underline">
                                    Visit Website
                                </a>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {item.tags.map((tag, index) => (
                                    <span key={index} className="bg-gray-100 text-gray-600 px-2 py-1 text-[10px] rounded-full border border-gray-200">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}