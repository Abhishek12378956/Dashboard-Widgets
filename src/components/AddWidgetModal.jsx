import React, { useState } from "react";
import { X, Search } from "lucide-react";
import { widgetTemplates } from "../data/dashboardData";

const AddWidgetModal = ({
  isOpen,
  onClose,
  categories,
  onAddWidget,
}) => {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedWidgets, setSelectedWidgets] = useState(new Set());
  const [customWidgetName, setCustomWidgetName] = useState("");
  const [customWidgetText, setCustomWidgetText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTemplates = widgetTemplates.filter((template) =>
    template.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleWidgetToggle = (widgetId) => {
    const newSelected = new Set(selectedWidgets);
    if (newSelected.has(widgetId)) {
      newSelected.delete(widgetId);
    } else {
      newSelected.add(widgetId);
    }
    setSelectedWidgets(newSelected);
  };

  const handleConfirm = () => {
    if (!selectedCategory) return;

    // Add selected template widgets
    selectedWidgets.forEach((widgetId) => {
      const template = widgetTemplates.find((t) => t.id === widgetId);
      if (template) {
        onAddWidget(selectedCategory, {
          ...template,
          id: `${template.id}-${Date.now()}-${Math.random()}`,
        });
      }
    });

    // Add custom widget if provided
    if (customWidgetName.trim() && customWidgetText.trim()) {
      onAddWidget(selectedCategory, {
        id: `custom-${Date.now()}-${Math.random()}`,
        name: customWidgetName.trim(),
        type: "text",
        data: {
          message: customWidgetText.trim(),
        },
      });
    }

    // Reset form
    setSelectedWidgets(new Set());
    setCustomWidgetName("");
    setCustomWidgetText("");
    setSelectedCategory("");
    setSearchQuery("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl mx-auto h-[90vh] max-h-[800px] min-h-[600px] flex flex-col sm:max-w-2xl lg:max-w-3xl xl:max-w-4xl">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-900">Add Widget</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div>
            <p className="text-sm text-gray-600 mb-6">
              Create a custom widget with your own name and text content
            </p>

            {/* Category Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Select Category *
              </label>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-4 py-2 text-sm rounded-lg transition-colors ${
                      selectedCategory === category.id
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Widget Form */}
            <div className="space-y-4 bg-blue-50 p-6 rounded-lg border border-blue-200">
              <h3 className="font-medium text-gray-900 flex items-center">
                <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                Create Custom Widget
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Widget Name *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., My Custom Widget, Security Alert, etc."
                    value={customWidgetName}
                    onChange={(e) => setCustomWidgetName(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div className="flex items-end">
                  <div className="text-xs text-gray-500">
                    * Required fields. Your widget will be added as a text widget to the selected category.
                  </div>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Widget Text *
                </label>
                <textarea
                  placeholder="Enter the text content that will be displayed in your widget..."
                  value={customWidgetText}
                  onChange={(e) => setCustomWidgetText(e.target.value)}
                  rows={5}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>
            </div>

            {/* Template Widgets (Optional) */}
            <div className="space-y-4 border-t pt-6">
              <div className="flex items-center justify-between">
                <h3 className="font-medium text-gray-900">
                  Or choose from pre-built templates (optional):
                </h3>
                <button
                  onClick={() => setSearchQuery("")}
                  className="text-sm text-blue-600 hover:text-blue-700"
                >
                  Clear search
                </button>
              </div>
              
              {/* Search */}
              <div className="relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={16}
                />
                <input
                  type="text"
                  placeholder="Search widget templates..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Widget Templates */}
              <div className="space-y-2 max-h-48 overflow-y-auto border border-gray-200 rounded-md p-3">
                {filteredTemplates.map((template) => (
                  <label
                    key={template.id}
                    className="flex items-center space-x-3 cursor-pointer p-2 hover:bg-gray-50 rounded"
                  >
                    <input
                      type="checkbox"
                      checked={selectedWidgets.has(template.id)}
                      onChange={() => handleWidgetToggle(template.id)}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">{template.name}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-gray-200 flex justify-end space-x-3 bg-gray-50 rounded-b-lg flex-shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={
              !selectedCategory ||
              (selectedWidgets.size === 0 &&
                (!customWidgetName.trim() || !customWidgetText.trim()))
            }
            className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-md transition-colors"
          >
            {customWidgetName.trim() && customWidgetText.trim() 
              ? "Add Custom Widget" 
              : selectedWidgets.size > 0 
                ? `Add ${selectedWidgets.size} Template Widget${selectedWidgets.size > 1 ? 's' : ''}`
                : "Add Widget"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddWidgetModal;
