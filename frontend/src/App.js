import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import Navbar from './components/Navbar.js';
import FilesList from './components/FilesList.js';
import FilesData from './components/FilesData.js';
import { getFilesList, getFilesData } from './services/api.js';

const App = () => {
  const [files, setFiles] = useState([]);
  const [filesData, setFilesData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);

  useEffect(() => {
    fetchFilesList();
  }, []);

  const fetchFilesList = async () => {
    try {
      setLoading(true);
      const data = await getFilesList();
      setFiles(data);
      setError(null);
    } catch (err) {
      setError('Error al cargar la lista de archivos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFetchData = async (fileName = null) => {
    try {
      setLoading(true);
      setSelectedFile(fileName);
      const result = await getFilesData(fileName);
      setFilesData(result.data || []);
      setError(null);
    } catch (err) {
      setError('Error al cargar los datos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <Container className="mt-4">
        <Row>
          <Col>
            <h1 className="mb-4">Gestión de Archivos CSV</h1>
            {error && (
              <Alert variant="danger" onClose={() => setError(null)} dismissible>
                {error}
              </Alert>
            )}
          </Col>
        </Row>
        <Row>
          <Col md={4}>
            <FilesList 
              files={files} 
              loading={loading}
              onSelectFile={handleFetchData}
              selectedFile={selectedFile}
            />
          </Col>
          <Col md={8}>
            <FilesData 
              data={filesData}
              loading={loading}
            />
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default App;
