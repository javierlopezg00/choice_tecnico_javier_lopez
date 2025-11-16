const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/v1';

export const getFilesList = async () => {
  try {
    const response = await fetch(`${API_URL}/files/list`);
    const data = await response.json();
    return data.success ? data.files : [];
  } catch (error) {
    console.error('Error fetching files list:', error);
    throw error;
  }
};

export const getFilesData = async (fileName = null) => {
  try {
    const url = fileName 
      ? `${API_URL}/files/data?fileName=${fileName}`
      : `${API_URL}/files/data`;
    
    const response = await fetch(url);
    const data = await response.json();
    return data.success ? data : { data: [], errors: [] };
  } catch (error) {
    console.error('Error fetching files data:', error);
    throw error;
  }
};
