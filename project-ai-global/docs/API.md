# Dokumentasi API AI Global

## Otentikasi

API ini menggunakan JWT (JSON Web Token) untuk otentikasi. Untuk mengakses endpoint yang dilindungi, Anda harus menyertakan header Authorization dengan format:

```
Authorization: Bearer <token>
```

## Endpoint Umum

### Otentikasi

#### Registrasi Pengguna Baru
- **URL**: `/api/auth/register`
- **Method**: `POST`
- **Content-Type**: `application/json`
- **Body**:
  ```json
  {
    "firstName": "string, maks 50 karakter",
    "lastName": "string, maks 50 karakter",
    "email": "string, format email valid",
    "password": "string, minimal 8 karakter"
  }
  ```
- **Response Sukses**:
  ```json
  {
    "success": true,
    "message": "User registered successfully",
    "data": {
      "user": {
        "id": "integer",
        "email": "string",
        "firstName": "string",
        "lastName": "string"
      },
      "accessToken": "string",
      "refreshToken": "string"
    }
  }
  ```
- **Response Error**:
  ```json
  {
    "success": false,
    "error": "string"
  }
  ```

#### Login Pengguna
- **URL**: `/api/auth/login`
- **Method**: `POST`
- **Content-Type**: `application/json`
- **Body**:
  ```json
  {
    "email": "string, format email valid",
    "password": "string"
  }
  ```
- **Response Sukses**:
  ```json
  {
    "success": true,
    "message": "Login successful",
    "data": {
      "user": {
        "id": "integer",
        "email": "string",
        "firstName": "string",
        "lastName": "string"
      },
      "accessToken": "string",
      "refreshToken": "string"
    }
  }
  ```

#### Ambil Profil Pengguna
- **URL**: `/api/auth/profile`
- **Method**: `GET`
- **Headers**: 
  - `Authorization: Bearer <token>`
- **Response Sukses**:
  ```json
  {
    "success": true,
    "data": {
      "user": {
        "id": "integer",
        "email": "string"
      }
    }
  }
  ```

### Pricing

#### Ambil Semua Rencana Harga
- **URL**: `/api/pricing`
- **Method**: `GET`
- **Headers**: (Opsional) `Authorization: Bearer <token>`
- **Response**:
  ```json
  {
    "success": true,
    "data": {
      "starter": {
        "monthly": 0,
        "description": "string"
      },
      "professional": {
        "monthly": 49,
        "description": "string"
      },
      "enterprise": {
        "monthly": "Custom",
        "description": "string"
      }
    }
  }
  ```

#### Ambil Harga Berdasarkan Wilayah
- **URL**: `/api/pricing/region/{regionCode}`
- **Method**: `GET`
- **URL Params**: `regionCode=[string]`
- **Allowed Values**: `global`, `asia-pacific`, `indonesia`, dll.
- **Headers**: (Opsional) `Authorization: Bearer <token>`
- **Response**:
  ```json
  {
    "success": true,
    "data": {
      "starter": {
        "monthly": 0,
        "description": "string"
      },
      "professional": {
        "monthly": 39,
        "description": "string"
      },
      "enterprise": {
        "monthly": "Custom",
        "description": "string"
      }
    }
  }
  ```

#### Kalkulasi Estimasi Harga
- **URL**: `/api/pricing/estimate`
- **Method**: `POST`
- **Content-Type**: `application/json`
- **Headers**: (Opsional) `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "region": "string",
    "plan": "string",
    "usage": {
      "workflowExecutions": "integer",
      "languages": "integer"
    }
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "data": {
      "basePrice": "number|string",
      "additionalCost": "number",
      "total": "number|string",
      "currency": "string",
      "usage": "object"
    }
  }
  ```

## Error Codes

- `400`: Bad Request - Input tidak valid
- `401`: Unauthorized - Token tidak valid atau tidak disertakan
- `403`: Forbidden - Token tidak valid atau telah kadaluarsa
- `404`: Not Found - Endpoint tidak ditemukan
- `429`: Too Many Requests - Terlalu banyak permintaan dari IP ini
- `500`: Internal Server Error - Kesalahan internal server

## Rate Limiting

API ini menerapkan rate limiting:
- 100 permintaan per 15 menit per IP
- Jika melebihi batas, respons akan berisi pesan: "Too many requests from this IP, please try again later."

## Keamanan

- Input disanitasi untuk mencegah XSS
- Validasi input menggunakan express-validator
- Koneksi database menggunakan connection pooling
- Password di-hash menggunakan bcrypt
- Token JWT memiliki masa berlaku 15 menit untuk access token dan 7 hari untuk refresh token