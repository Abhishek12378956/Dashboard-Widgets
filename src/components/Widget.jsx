import React, { useState } from "react";
import {
  X,
  BarChart3,
  Edit2,
  Check,
  X as XIcon,
  GripVertical,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const Widget = ({ widget, onRemove, categoryId, onEdit }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: widget.id });
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(widget.name || "");
  const [editText, setEditText] = useState(widget.data?.message || "");

  const cancelEdit = () => {
    setIsEditing(false);
    setEditName(widget.name || "");
    setEditText(widget.data?.message || "");
  };

  const saveEdit = () => {
    const updates = {};
    if (editName !== widget.name) updates.name = editName;
    if (widget.type === "text" && editText !== widget.data?.message) {
      updates.data = { ...(widget.data || {}), message: editText };
    }

    if (Object.keys(updates).length > 0) {
      onEdit && onEdit(categoryId, widget.id, updates);
    }

    setIsEditing(false);
  };

  const renderWidgetContent = () => {
    switch (widget.type) {
      case "donut":
        return <DonutChart data={widget.data} />;
      case "progress":
        return <ProgressChart data={widget.data} />;
      case "empty":
        return <EmptyChart message={widget.data.message} />;
      case "text":
        return isEditing ? (
          <div>
            <textarea
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </div>
        ) : (
          <TextWidget message={widget.data.message} />
        );
      default:
        return <div className="p-4 text-gray-500">Unknown widget type</div>;
    }
  };

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow animate-fade-in"
    >
      <div className="p-4 border-b border-gray-100 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <button
            {...attributes}
            {...listeners}
            className="text-gray-400 hover:text-gray-600 drag-handle"
            aria-label="Drag to reorder"
          >
            <GripVertical size={16} />
          </button>
          {isEditing ? (
            <input
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="px-2 py-1 border border-gray-300 rounded-md text-sm"
            />
          ) : (
            <h3 className="font-medium text-gray-900">{widget.name}</h3>
          )}
        </div>

        <div className="flex items-center space-x-2">
          {isEditing ? (
            <>
              <button
                onClick={saveEdit}
                className="text-green-600 hover:text-green-800"
                aria-label="Save"
              >
                <Check size={16} />
              </button>
              <button
                onClick={cancelEdit}
                className="text-gray-400 hover:text-gray-600"
                aria-label="Cancel"
              >
                <XIcon size={16} />
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="text-gray-500 hover:text-blue-600"
                aria-label="Edit"
              >
                <Edit2 size={16} />
              </button>
              <button
                onClick={() => onRemove(categoryId, widget.id)}
                className="text-gray-400 hover:text-red-500 transition-colors"
                aria-label="Remove widget"
              >
                <X size={16} />
              </button>
            </>
          )}
        </div>
      </div>
      <div className="p-4">{renderWidgetContent()}</div>
    </div>
  );
};

const DonutChart = ({ data }) => {
  const chartData = [
    { name: "Connected", value: data.connected || 0, color: "#3B82F6" },
    { name: "Not Connected", value: data.notConnected || 0, color: "#E5E7EB" },
    { name: "Failed", value: data.failed || 0, color: "#EF4444" },
    { name: "Warning", value: data.warning || 0, color: "#F59E0B" },
    { name: "Not Available", value: data.notAvailable || 0, color: "#9CA3AF" },
    { name: "Passed", value: data.passed || 0, color: "#10B981" },
  ].filter((item) => item.value > 0);

  return (
    <div className="h-48 flex items-center justify-between">
      <div className="w-32 h-32 relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={30}
              outerRadius={60}
              paddingAngle={2}
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">{data.total}</div>
            <div className="text-xs text-gray-500">Total</div>
          </div>
        </div>
      </div>
      <div className="flex-1 ml-6">
        <div className="space-y-2">
          {chartData.map((item, index) => (
            <div key={index} className="flex items-center text-sm">
              <div
                className="w-3 h-3 rounded-full mr-2"
                style={{ backgroundColor: item.color }}
              ></div>
              <span className="flex-1">{item.name}</span>
              <span className="font-medium">({item.value})</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ProgressChart = ({ data }) => {
  const criticalPercent = (data.critical / data.total) * 100;
  const highPercent = (data.high / data.total) * 100;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <span className="text-lg font-bold text-gray-900">{data.total}</span>
        <span className="text-sm text-gray-500">Total Vulnerabilities</span>
      </div>
      <div className="space-y-3">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-red-500 h-2 rounded-full"
            style={{ width: `${criticalPercent}%` }}
          ></div>
        </div>
        <div className="flex justify-between text-sm">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-red-500 rounded mr-2"></div>
            <span>Critical ({data.critical})</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-orange-500 rounded mr-2"></div>
            <span>High ({data.high})</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const EmptyChart = ({ message }) => (
  <div className="h-32 flex flex-col items-center justify-center text-gray-400">
    <BarChart3 size={32} className="mb-2" />
    <p className="text-sm">{message}</p>
  </div>
);

const TextWidget = ({ message }) => (
  <div className="h-32 flex items-center justify-center">
    <p className="text-gray-700 text-center">{message}</p>
  </div>
);

export default Widget;
