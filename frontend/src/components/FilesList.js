import React from 'react';
import { Card, ListGroup, Spinner } from 'react-bootstrap';

const FilesList = ({ files, loading, onSelectFile, selectedFile }) => {
  if (loading && files.length === 0) {
    return (
      <Card>
        <Card.Body className="text-center">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Cargando...</span>
          </Spinner>
        </Card.Body>
      </Card>
    );
  }

  return (
    <Card>
      <Card.Header>
        <h5 className="mb-0">Archivos Disponibles</h5>
      </Card.Header>
      <Card.Body className="p-0">
        {files.length === 0 ? (
          <div className="p-3 text-muted text-center">
            No hay archivos disponibles
          </div>
        ) : (
          <ListGroup variant="flush">
            <ListGroup.Item 
              action 
              onClick={() => onSelectFile(null)}
            >
              Todos los archivos
            </ListGroup.Item>
            {files.map((file, index) => (
              <ListGroup.Item
                key={index}
                action
                onClick={() => onSelectFile(file)}
              >
                {file}
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}
      </Card.Body>
      {files.length > 0 && (
        <Card.Footer>
          <small className="text-muted">
            Total: {files.length} archivo{files.length !== 1 ? 's' : ''}
          </small>
        </Card.Footer>
      )}
    </Card>
  );
};

export default FilesList;
