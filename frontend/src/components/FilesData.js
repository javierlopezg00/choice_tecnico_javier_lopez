import React from 'react';
import { Card, Spinner, Table, Badge } from 'react-bootstrap';

const FilesData = ({ data, loading }) => {
  if (loading) {
    return (
      <Card>
        <Card.Body className="text-center py-5">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Cargando datos...</span>
          </Spinner>
          <p className="mt-3 text-muted">Procesando archivos...</p>
        </Card.Body>
      </Card>
    );
  }

  if (!data || data.length === 0) {
    return (
      <Card>
        <Card.Body className="text-center py-5">
          <p className="text-muted">
            No hay datos disponibles
          </p>
        </Card.Body>
      </Card>
    );
  }

  return (
    <div>
      {data.map((fileData, index) => (
        <Card key={index} className="mb-3">
          <Card.Header className="d-flex justify-content-between align-items-center">
            <span>
              <strong>{fileData.file}</strong>
            </span>
            <Badge bg="primary">
              {fileData.lines?.length || 0} lineas
            </Badge>
          </Card.Header>
          <Card.Body>
            {!fileData.lines || fileData.lines.length === 0 ? (
              <p className="text-muted">Sin datos válidos</p>
            ) : (
              <div className="table-responsive">
                <Table striped bordered hover size="sm">
                  <thead>
                    <tr>
                      {Object.keys(fileData.lines[0]).map((key) => (
                        <th key={key}>{key}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {fileData.lines.map((line, idx) => (
                      <tr key={idx}>
                        {Object.values(line).map((value, vIdx) => (
                          <td key={vIdx}>{value}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            )}
          </Card.Body>
        </Card>
      ))}
    </div>
  );
};

export default FilesData;
