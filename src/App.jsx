import React from "react";
import { Plus, Search, Menu, ChevronRight } from "lucide-react";
import Widget from "./components/Widget";
import AddWidgetModal from "./components/AddWidgetModal";
import { useAppSelector, useAppDispatch } from "./store/hooks";
import {
  openModal,
  closeModal,
  setGlobalSearchQuery,
  addWidget,
  removeWidget,
  editWidget,
  setActiveId,
  moveWidget,
} from "./store/slices/dashboardSlice";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
// NOTE: @dnd-kit/modifiers is provided by @dnd-kit/core in some versions; use optional require fallback
let restrictToParentElement;
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  restrictToParentElement =
    require("@dnd-kit/modifiers").restrictToParentElement;
} catch (e) {
  // fallback to undefined modifier if package not found during build
  restrictToParentElement = undefined;
}

function App() {
  const dispatch = useAppDispatch();
  const { categories, isModalOpen, globalSearchQuery, activeId } = useAppSelector((state) => state.dashboard);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleAddWidget = (categoryId, widget) => {
    dispatch(addWidget({ categoryId, widget }));
  };

  const handleRemoveWidget = (categoryId, widgetId) => {
    dispatch(removeWidget({ categoryId, widgetId }));
  };

  const handleEditWidget = (categoryId, widgetId, updates) => {
    dispatch(editWidget({ categoryId, widgetId, updates }));
  };

  const handleDragStart = (event) => {
    dispatch(setActiveId(event.active.id));
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      dispatch(setActiveId(null));
      return;
    }

    // Find source category and widget
    let sourceCategoryId = null;
    let sourceWidget = null;

    categories.forEach((category) => {
      const widgetIndex = category.widgets.findIndex((w) => w.id === active.id);
      if (widgetIndex !== -1) {
        sourceCategoryId = category.id;
        sourceWidget = category.widgets[widgetIndex];
      }
    });

    if (!sourceCategoryId || !sourceWidget) {
      dispatch(setActiveId(null));
      return;
    }

    // Check if dropping on another widget
    let targetCategoryId = null;
    let targetIndex = -1;

    categories.forEach((category) => {
      const widgetIndex = category.widgets.findIndex((w) => w.id === over.id);
      if (widgetIndex !== -1) {
        targetCategoryId = category.id;
        targetIndex = widgetIndex;
      }
    });

    // If dropping on a widget, determine the target category
    if (targetCategoryId) {
      dispatch(moveWidget({
        sourceCategoryId,
        targetCategoryId,
        widgetId: active.id,
        targetIndex
      }));
    } else {
      // If dropping on empty space or category area, try to find the target category
      const overElement = document.elementFromPoint(event.over.rect.left + event.over.rect.width / 2, event.over.rect.top + event.over.rect.height / 2);
      const categoryElement = overElement?.closest('[data-category-id]');
      
      if (categoryElement) {
        const targetCategoryId = categoryElement.getAttribute('data-category-id');
        dispatch(moveWidget({
          sourceCategoryId,
          targetCategoryId,
          widgetId: active.id
        }));
      }
    }

    dispatch(setActiveId(null));
  };

  const handleDragCancel = () => {
    dispatch(setActiveId(null));
  };

  const filteredCategories = categories
    .map((category) => ({
      ...category,
      widgets: category.widgets.filter((widget) =>
        widget.name.toLowerCase().includes(globalSearchQuery.toLowerCase())
      ),
    }))
    .filter(
      (category) => globalSearchQuery === "" || category.widgets.length > 0
    );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Menu size={20} className="text-gray-600" />
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <span>Home</span>
                <ChevronRight size={16} />
                <span className="font-medium text-gray-900">Dashboard V2</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={16}
                />
                <input
                  type="text"
                  placeholder="Search anything..."
                  value={globalSearchQuery}
                  onChange={(e) => dispatch(setGlobalSearchQuery(e.target.value))}
                  className="pl-10 pr-4 py-2 w-64 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <button
                onClick={() => dispatch(openModal())}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-md transition-colors"
              >
                <Plus size={16} />
                <span>Add Widget</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            CNAPP Dashboard
          </h1>
        </div>

        {/* Dashboard Categories */}
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onDragCancel={handleDragCancel}
        >
          <SortableContext
            items={categories.flatMap(cat => cat.widgets.map(w => w.id))}
            strategy={rectSortingStrategy}
          >
            <div className="space-y-8">
            {filteredCategories.map((category) => (
              <div key={category.id} className="space-y-4" data-category-id={category.id}>
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">
                    {category.name}
                  </h2>
                  <button
                    onClick={() => dispatch(openModal())}
                    className="flex items-center space-x-2 text-gray-500 hover:text-blue-600 transition-colors"
                  >
                    <Plus size={16} />
                    <span className="text-sm">Add Widget</span>
                  </button>
                </div>

                {category.widgets.length === 0 ? (
                  <div 
                    className="bg-white rounded-lg border-2 border-dashed border-gray-300 p-8 text-center hover:border-blue-400 transition-colors min-h-[200px] flex flex-col items-center justify-center"
                    data-category-id={category.id}
                  >
                    <p className="text-gray-500 mb-4">No widgets in this category</p>
                    <p className="text-sm text-gray-400 mb-4">Drop widgets here to move them to this category</p>
                    <button
                      onClick={() => dispatch(openModal())}
                      className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-md transition-colors"
                    >
                      Add Widget
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {category.widgets.map((widget) => (
                      <Widget
                        key={widget.id}
                        widget={widget}
                        categoryId={category.id}
                        onRemove={handleRemoveWidget}
                        onEdit={handleEditWidget}
                      />
                    ))}
                    <div
                      className="bg-white rounded-lg border-2 border-dashed border-gray-300 p-6 flex flex-col items-center justify-center text-gray-500 hover:border-blue-400 hover:text-blue-600 cursor-pointer transition-colors min-h-[200px]"
                      onClick={() => dispatch(openModal())}
                    >
                      <Plus size={32} className="mb-2" />
                      <span>Add Widget</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
            </div>
          </SortableContext>

          <DragOverlay>
            {activeId ? (
              <div className="drag-overlay">
                {(() => {
                  // Find the dragged widget
                  let draggedWidget = null;
                  let draggedCategoryId = null;
                  categories.forEach((category) => {
                    const widget = category.widgets.find(
                      (w) => w.id === activeId
                    );
                    if (widget) {
                      draggedWidget = widget;
                      draggedCategoryId = category.id;
                    }
                  });

                  return draggedWidget ? (
                    <Widget
                      widget={draggedWidget}
                      categoryId={draggedCategoryId}
                      onRemove={() => {}}
                      onEdit={() => {}}
                    />
                  ) : null;
                })()}
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </main>

      {/* Add Widget Modal */}
      <AddWidgetModal
        isOpen={isModalOpen}
        onClose={() => dispatch(closeModal())}
        categories={categories}
        onAddWidget={handleAddWidget}
      />
    </div>
  );
}

export default App;
