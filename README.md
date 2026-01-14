# Crypto Service

A NestJS-based REST API service for encrypting and decrypting data using RSA and AES encryption.

## Features

- RSA encryption/decryption with public/private keys
- AES-256-CBC encryption for payload data
- Swagger API documentation at `/api-docs`
- Input validation (0-2000 characters for payload)
- Comprehensive unit tests

## Prerequisites

- Node.js (v18 or higher)
- pnpm

## Installation

```bash
pnpm install
```

## How to Start Service

### Development Mode
```bash
pnpm start:dev
```

### Production Mode
```bash
pnpm build
pnpm start
```

The service will start on `http://localhost:3000`

## API Documentation

Access Swagger documentation at: `http://localhost:3000/api-docs`

## API Endpoints

### POST /get-encrypt-data
Encrypts a payload using AES encryption and encrypts the AES key with RSA private key.

**Request Body:**
```json
{
  "payload": "string (0-2000 characters)"
}
```

**Response:**
```json
{
  "successful": true,
  "error_code": "",
  "data": {
    "data1": "encrypted AES key",
    "data2": "encrypted payload"
  }
}
```

### POST /get-decrypt-data
Decrypts data by first decrypting the AES key with RSA public key, then decrypting the payload with the AES key.

**Request Body:**
```json
{
  "data1": "encrypted AES key",
  "data2": "encrypted payload"
}
```

**Response:**
```json
{
  "successful": true,
  "error_code": "",
  "data": {
    "payload": "decrypted string"
  }
}
```

## Running Tests

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run tests with coverage
pnpm test:cov
```

## Encryption Flow

### Encryption Process:
1. Validate request payload (0-2000 characters)
2. Generate random AES key (256-bit)
3. Encrypt payload with AES key → data2
4. Encrypt AES key with RSA private key → data1
5. Return data1 and data2

### Decryption Process:
1. Validate request (data1 and data2 required)
2. Decrypt data1 with RSA public key → get AES key
3. Decrypt data2 with AES key → get original payload
4. Return payload

## Technology Stack

- NestJS Framework
- TypeScript
- Swagger/OpenAPI
- Jest (Unit Testing)
- Node.js Crypto Module
