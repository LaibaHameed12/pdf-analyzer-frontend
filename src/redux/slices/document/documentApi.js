// redux/slices/document/documentApi.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const documentApi = createApi({
    reducerPath: 'documentApi',
    baseQuery: fetchBaseQuery({
        baseUrl: `${process.env.NEXT_PUBLIC_API_URL}/document`,
    }),
    tagTypes: ['Document'],
    endpoints: (builder) => ({
        // Upload file and return { documentId, summary, highlights, category }
        uploadDocument: builder.mutation({
            query: (file) => {
                const form = new FormData();
                form.append('file', file);
                return {
                    url: 'upload',
                    method: 'POST',
                    body: form,
                };
            },
            // optimistic: invalidate specific document id returned by backend
            invalidatesTags: (result) =>
                result && result.documentId ? [{ type: 'Document', id: result.documentId }] : [],
        }),

        // Get document by id: GET /document/:id
        getDocument: builder.query({
            query: (id) => `/${id}`,
            providesTags: (result, error, id) => [{ type: 'Document', id }],
        }),

        // Ask question: POST /document/:id/ask { question }
        askQuestion: builder.mutation({
            query: ({ id, question }) => ({
                url: `/${id}/ask`,
                method: 'POST',
                body: JSON.stringify({ question }),
                headers: { 'Content-Type': 'application/json' },
            }),
        }),
    }),
});

export const {
    useUploadDocumentMutation,
    useGetDocumentQuery,
    useAskQuestionMutation,
} = documentApi;
