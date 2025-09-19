// redux/slices/document/documentSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    currentDocumentId: null,
    currentDocument: null, 
    ui: {
        uploading: false,
        error: null,
    },
};

const documentSlice = createSlice({
    name: 'document',
    initialState,
    reducers: {
        setCurrentDocumentId(state, action) {
            state.currentDocumentId = action.payload;
        },
        setCurrentDocument(state, action) {
            state.currentDocument = action.payload;
        },
        clearCurrentDocument(state) {
            state.currentDocumentId = null;
            state.currentDocument = null;
            state.ui.error = null;
        },
        setUploading(state, action) {
            state.ui.uploading = action.payload;
        },
        setError(state, action) {
            state.ui.error = action.payload;
        },
    },
});

export const {
    setCurrentDocumentId,
    setCurrentDocument,
    clearCurrentDocument,
    setUploading,
    setError,
} = documentSlice.actions;

export default documentSlice.reducer;
