import { createSlice } from '@reduxjs/toolkit';
import { initialDashboardData } from '../../data/dashboardData';

const initialState = {
  categories: initialDashboardData.categories,
  isModalOpen: false,
  searchQuery: '',
  globalSearchQuery: '',
  activeId: null,
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    // Modal actions
    openModal: (state) => {
      state.isModalOpen = true;
    },
    closeModal: (state) => {
      state.isModalOpen = false;
      state.searchQuery = '';
    },
    
    // Search actions
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setGlobalSearchQuery: (state, action) => {
      state.globalSearchQuery = action.payload;
    },
    
    // Widget actions
    addWidget: (state, action) => {
      const { categoryId, widget } = action.payload;
      const category = state.categories.find(cat => cat.id === categoryId);
      if (category) {
        category.widgets.push(widget);
      }
    },
    
    removeWidget: (state, action) => {
      const { categoryId, widgetId } = action.payload;
      const category = state.categories.find(cat => cat.id === categoryId);
      if (category) {
        category.widgets = category.widgets.filter(w => w.id !== widgetId);
      }
    },
    
    editWidget: (state, action) => {
      const { categoryId, widgetId, updates } = action.payload;
      const category = state.categories.find(cat => cat.id === categoryId);
      if (category) {
        const widget = category.widgets.find(w => w.id === widgetId);
        if (widget) {
          Object.assign(widget, updates);
        }
      }
    },
    
    // Drag and drop actions
    setActiveId: (state, action) => {
      state.activeId = action.payload;
    },
    
    moveWidget: (state, action) => {
      const { sourceCategoryId, targetCategoryId, widgetId, targetIndex } = action.payload;
      
      // Find and remove widget from source category
      const sourceCategory = state.categories.find(cat => cat.id === sourceCategoryId);
      if (!sourceCategory) return;
      
      const widgetIndex = sourceCategory.widgets.findIndex(w => w.id === widgetId);
      if (widgetIndex === -1) return;
      
      const widget = sourceCategory.widgets[widgetIndex];
      sourceCategory.widgets.splice(widgetIndex, 1);
      
      // Add widget to target category
      const targetCategory = state.categories.find(cat => cat.id === targetCategoryId);
      if (targetCategory) {
        if (targetIndex !== undefined) {
          targetCategory.widgets.splice(targetIndex, 0, widget);
        } else {
          targetCategory.widgets.push(widget);
        }
      }
    },
    
    reorderWidgets: (state, action) => {
      const { categoryId, widgets } = action.payload;
      const category = state.categories.find(cat => cat.id === categoryId);
      if (category) {
        category.widgets = widgets;
      }
    },
  },
});

export const {
  openModal,
  closeModal,
  setSearchQuery,
  setGlobalSearchQuery,
  addWidget,
  removeWidget,
  editWidget,
  setActiveId,
  moveWidget,
  reorderWidgets,
} = dashboardSlice.actions;

export default dashboardSlice.reducer;
