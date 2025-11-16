import { getFilesList, getFilesData } from '../services/api';

global.fetch = jest.fn();

describe('API Service', () => {
  beforeEach(() => {
    fetch.mockClear();
  });

  describe('getFilesList', () => {
    test('retorna lista de archivos correctamente', async () => {
      const mockFiles = ['test1.csv', 'test2.csv'];
      fetch.mockResolvedValueOnce({
        json: async () => ({ success: true, files: mockFiles })
      });

      const result = await getFilesList();
      
      expect(fetch).toHaveBeenCalledWith('http://localhost:3000/v1/files/list');
      expect(result).toEqual(mockFiles);
    });

    test('retorna array vacío cuando success es false', async () => {
      fetch.mockResolvedValueOnce({
        json: async () => ({ success: false })
      });

      const result = await getFilesList();
      expect(result).toEqual([]);
    });
  });

  describe('getFilesData', () => {
    test('obtiene datos sin fileName', async () => {
      const mockData = { success: true, data: [], errors: [] };
      fetch.mockResolvedValueOnce({
        json: async () => mockData
      });

      const result = await getFilesData();
      
      expect(fetch).toHaveBeenCalledWith('http://localhost:3000/v1/files/data');
      expect(result).toEqual(mockData);
    });

    test('obtiene datos con fileName específico', async () => {
      const mockData = { success: true, data: [], errors: [] };
      fetch.mockResolvedValueOnce({
        json: async () => mockData
      });

      await getFilesData('test.csv');
      
      expect(fetch).toHaveBeenCalledWith('http://localhost:3000/v1/files/data?fileName=test.csv');
    });

    test('retorna estructura por defecto cuando success es false', async () => {
      fetch.mockResolvedValueOnce({
        json: async () => ({ success: false })
      });

      const result = await getFilesData();
      expect(result).toEqual({ data: [], errors: [] });
    });
  });
});
