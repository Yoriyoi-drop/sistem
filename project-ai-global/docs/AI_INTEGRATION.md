# Dokumentasi Integrasi AI: LangGraph dan n8n

## Ikhtisar

AI Global menyediakan integrasi dengan dua platform orkestrasi AI utama:
1. **LangGraph** - Framework untuk membangun aplikasi AI berbasis state graph
2. **n8n** - Platform workflow automation dengan dukungan AI

## Konfigurasi

Sebelum menggunakan integrasi, pastikan Anda telah menyiapkan kredensial API di file `.env`:

```
LANGGRAPH_API_KEY=your_langgraph_api_key_here
N8N_API_KEY=your_n8n_api_key_here
```

## Endpoint LangGraph

### Ambil Status Layanan
- **URL**: `/api/langgraph/status`
- **Method**: `GET`
- **Headers**: `Authorization: Bearer <token>` (jika otentikasi diperlukan)
- **Response**:
  ```json
  {
    "connected": true,
    "version": "string",
    "activeWorkflows": "number",
    "lastUpdated": "ISO date string",
    "health": "string"
  }
  ```

### Eksekusi Workflow
- **URL**: `/api/langgraph/execute`
- **Method**: `POST`
- **Content-Type**: `application/json`
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "workflowId": "string",
    "input": "object - input untuk workflow"
  }
  ```
- **Response**:
  ```json
  {
    "workflowId": "string",
    "executionId": "string",
    "status": "string (completed|failed|running)",
    "output": {
      "result": "string",
      "processedItems": "number",
      "timestamp": "ISO date string"
    },
    "executionTime": "string (e.g., '245ms')"
  }
  ```

### Ambil Riwayat Eksekusi
- **URL**: `/api/langgraph/history`
- **Method**: `GET`
- **Headers**: `Authorization: Bearer <token>`
- **Response**:
  ```json
  [
    {
      "executionId": "string",
      "workflowId": "string",
      "status": "string",
      "timestamp": "ISO date string",
      "executionTime": "string"
    }
  ]
  ```

## Endpoint n8n

### Ambil Status Layanan
- **URL**: `/api/n8n/status`
- **Method**: `GET`
- **Headers**: `Authorization: Bearer <token>` (jika otentikasi diperlukan)
- **Response**:
  ```json
  {
    "connected": true,
    "version": "string",
    "activeWorkflows": "number",
    "lastUpdated": "ISO date string",
    "health": "string"
  }
  ```

### Eksekusi Workflow
- **URL**: `/api/n8n/execute`
- **Method**: `POST`
- **Content-Type**: `application/json`
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "workflowId": "string",
    "input": "object - input untuk workflow"
  }
  ```
- **Response**:
  ```json
  {
    "workflowId": "string",
    "executionId": "string",
    "status": "string (completed|failed|running)",
    "output": {
      "result": "string",
      "processedItems": "number",
      "timestamp": "ISO date string"
    },
    "executionTime": "string (e.g., '320ms')"
  }
  ```

### Ambil Riwayat Eksekusi
- **URL**: `/api/n8n/history`
- **Method**: `GET`
- **Headers**: `Authorization: Bearer <token>`
- **Response**:
  ```json
  [
    {
      "executionId": "string",
      "workflowId": "string",
      "status": "string",
      "timestamp": "ISO date string",
      "executionTime": "string"
    }
  ]
  ```

## Implementasi

### Backend Services
Layanan integrasi berada di:
- `backend/src/services/langgraphService.js`
- `backend/src/services/n8nService.js`

### Frontend Components
Komponen visualisasi statistik berada di:
- `frontend/src/app/dashboard/charts/LangGraphStats.jsx`
- `frontend/src/app/dashboard/charts/N8NStats.jsx`

## Error Handling

Kedua integrasi menangani berbagai jenis error:
- Koneksi jaringan gagal
- API key tidak valid
- Batas rate limit terlampaui
- Kesalahan dalam eksekusi workflow

## Best Practices

1. **Keamanan**: Jangan pernah menyertakan API key dalam kode frontend
2. **Penanganan Error**: Selalu tangani error dari layanan eksternal
3. **Pemantauan**: Log aktivitas eksekusi workflow untuk pemantauan
4. **Performa**: Gunakan caching untuk permintaan yang sering diulang
5. **Skalabilitas**: Rancang untuk menangani peningkatan penggunaan yang signifikan

## Troubleshooting

### Umum
- Pastikan API key valid dan aktif
- Periksa koneksi jaringan ke layanan eksternal
- Verifikasi izin dan pembatasan tingkat akun

### LangGraph
- Baca dokumentasi resmi LangGraph untuk spesifikasi workflow
- Gunakan format input yang sesuai dengan definisi workflow

### n8n
- Pastikan workflow telah dipublikasikan di instance n8n
- Konfirmasi parameter input yang diperlukan untuk workflow