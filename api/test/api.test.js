import { expect } from 'chai'
import request from 'supertest'
import app from '../src/server.js'

describe('API Endpoints Tests', () => {
  describe('GET /health', () => {
    it('debería retornar status 200', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200)

      expect(response.body).to.have.property('status', 'OK')
      expect(response.body).to.have.property('message')
    })
  })

  describe('GET /v1/files/data', () => {
    it('debería retornar archivos transformados', async function () {
      this.timeout(15000) 

      const response = await request(app)
        .get('/v1/files/data')
        .expect(200)

      expect(response.body).to.have.property('success', true)
      expect(response.body).to.have.property('data')
      expect(response.body.data).to.be.an('array')
      expect(response.body).to.have.property('total')
      expect(response.body).to.have.property('downloaded')
      expect(response.body).to.have.property('failed')
    })

    it('los archivos descargados deberían tener estructura correcta', async function () {
      this.timeout(30000)

      const response = await request(app)
        .get('/v1/files/data')
        .expect(200)

      const data = response.body.data

      if (data.length > 0) {
        expect(data[0]).to.have.property('file')
        expect(data[0]).to.have.property('lines')

        if (data[0].lines) {
          expect(data[0].lines).to.be.an('array')
        }
      }
    })
  })

  describe('GET /v1/files/list', () => {
    it('debería retornar la lista de archivos', async function () {
      this.timeout(10000)

      const response = await request(app)
        .get('/v1/files/list')
        .expect(200)

      expect(response.body).to.have.property('success', true)
      expect(response.body).to.have.property('files')
      expect(response.body.files).to.be.an('array')
    })

    it('cada archivo debería ser un string', async function () {
      this.timeout(10000)

      const response = await request(app)
        .get('/v1/files/list')
        .expect(200)

      const files = response.body.files

      if (files.length > 0) {
        files.forEach(file => {
          expect(file).to.be.a('string')
        })
      }
    })
  })

  describe('GET /ruta-inexistente', () => {
    it('debería retornar 404', async () => {
      const response = await request(app)
        .get('/ruta-inexistente')
        .expect(404)

      expect(response.body).to.have.property('error')
    })
  })
})
