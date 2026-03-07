import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 60000, // 60s for AI processing
});

/**
 * Upload and analyze a resume PDF.
 * @param {File} file - PDF file
 * @param {function} onProgress - optional upload progress callback
 * @returns {Promise<object>} analysis result
 */
export async function analyzeResume(file, onProgress) {
  const formData = new FormData();
  formData.append('resume', file);

  const { data } = await api.post('/analyze-resume', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (e) => {
      if (onProgress && e.total) {
        onProgress(Math.round((e.loaded * 100) / e.total));
      }
    },
  });

  return data;
}
