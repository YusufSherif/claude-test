import axios from 'axios';

const API_BASE_URL = '/api';

export const uploadDocument = async (file) => {
  const formData = new FormData();
  formData.append('document', file);

  const response = await axios.post(`${API_BASE_URL}/ocr/upload`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
};

export const processSample = async (sampleName) => {
  const response = await axios.post(`${API_BASE_URL}/ocr/process-sample`, {
    sampleName,
  });

  return response.data;
};

export const getSamples = async () => {
  const response = await axios.get(`${API_BASE_URL}/ocr/samples`);
  return response.data;
};

export const uploadDocumentDetailed = async (file) => {
  const formData = new FormData();
  formData.append('document', file);

  const response = await axios.post(`${API_BASE_URL}/ocr/upload-detailed`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
};
