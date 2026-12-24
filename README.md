# Banyuwangi Integrator

### Multi-Vendor Product Data Integration System

[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Node.js](https://img.shields.io/badge/Node.js-Runtime-339933?logo=nodedotjs)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-Backend-black?logo=express)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql)](https://www.postgresql.org/)
[![Neon](https://img.shields.io/badge/Neon-Cloud%20Database-00E599?logo=neon)](https://neon.tech/)
[![Vercel](https://img.shields.io/badge/Deployment-Vercel-black?logo=vercel)](https://vercel.com/)

**Banyuwangi Integrator** is a backend-based product data integration system developed to process and standardize product information from different vendor sources into a centralized database.

The system uses **Node.js, Express.js, and PostgreSQL (Neon)** to handle vendor data consumption, field mapping, data normalization, and database synchronization.

This project demonstrates the implementation of backend integration workflows, REST API development, and structured data management for a multi-vendor marketplace environment.

---

## Live Deployment

🌐 **Production:** [banyuwangi-integrator.vercel.app](https://banyuwangi-integrator.vercel.app)

📂 **GitHub Repository:** [izzah-oss/banyuwangi-integrator](https://github.com/izzah-oss/banyuwangi-integrator)

---

## Project Overview

In a multi-vendor marketplace environment, each vendor may provide product information using different data structures, field names, and value formats.

These differences make it difficult to consolidate product information into a single database.

Banyuwangi Integrator addresses this challenge by implementing a centralized data processing workflow that transforms vendor-specific product information into a standardized format.

The system consists of two main components:

- **Integration Service:** Processes vendor data, performs mapping and normalization, and synchronizes product records into PostgreSQL.
- **Vendor API Service:** Provides vendor product data through an HTTP REST API using Express.js.

## Key Features

| Feature | Description |
|---|---|
| Vendor Data Consumption | Reads product datasets from JSON sources. |
| Data Mapping | Maps vendor-specific fields into a unified product structure. |
| Price Normalization | Converts string-based prices into integer values. |
| Discount Calculation | Applies a 10% discount to the original product price. |
| Stock Normalization | Converts vendor stock information into standardized statuses. |
| REST API | Exposes Vendor B product data through an Express endpoint. |
| Database Synchronization | Stores processed product records in PostgreSQL. |
| Cloud Database | Uses Neon as the PostgreSQL hosting platform. |

---

## Technology Stack

| Technology | Purpose |
|---|---|
| JavaScript | Main programming language |
| Node.js | Backend runtime environment |
| Express.js | REST API development |
| PostgreSQL | Relational database |
| Neon | Cloud PostgreSQL database |
| node-postgres (`pg`) | PostgreSQL database connectivity |
| Axios | HTTP client dependency |
| dotenv | Environment variable management |
| Nodemon | Development server utility |
| JSON | Vendor data format |
| Vercel | Deployment platform |
| Git & GitHub | Version control |

---

## System Architecture

The application implements a data integration workflow consisting of vendor data sources, data processing, API services, and centralized database storage.

```text
       VENDOR DATA SOURCES
                |
        +-------+-------+
        |               |
        v               v
   Vendor A JSON   Vendor B JSON
        |               |
        |               v
        |        Express.js API
        |               |
        |        GET /api/v2/products/distro
        |               |
        +-------+-------+
                |
                v
       DATA INTEGRATION
                |
        +---------------+
        | Data Mapping   |
        +---------------+
                |
                v
        +---------------+
        | Normalization  |
        +---------------+
                |
                v
        +---------------+
        | Price & Stock  |
        | Transformation|
        +---------------+
                |
                v
        +---------------+
        | PostgreSQL     |
        | Neon Database  |
        +---------------+
```

*Architecture overview of the intended vendor integration workflow. The current integration script implements Vendor A mapping, while Vendor B API is exposed separately.*

---

## Core Implementation

### 1. Vendor Data Consumption

The integration service reads vendor product datasets from JSON files using Node.js File System (`fs`).

Example data sources:

- `vendor_a.json`
- `vendor_b.json`
- `vendor_c.json`

This approach allows vendor datasets to be processed locally before being transformed into a standardized product structure.

### 2. Data Mapping & Normalization

The `mapVendorA()` function transforms Vendor A product attributes into a unified schema.

**Original Vendor A Fields:**

| Vendor Field | Standardized Field |
|---|---|
| `kd_produk` | `id_produk` |
| `nm_brg` | `nama_produk` |
| `hrg` | `harga_final` |
| `ket_stok` | `stok_status` |

**Price Transformation**

The system converts the original price from a string into an integer and applies a 10% discount.

```javascript
const DISCOUNT = 0.10;

const originalPrice = parseInt(item.hrg);
const finalPrice = Math.round(
    originalPrice * (1 - DISCOUNT)
);
```

**Stock Normalization**

Vendor stock information is standardized into two possible values:

- `Tersedia`
- `Habis`

```javascript
const stokStatus =
    item.ket_stok.toLowerCase() === 'habis'
        ? 'Habis'
        : 'Tersedia';
```

### 3. Vendor B REST API

The project includes an Express.js server that provides product information from Vendor B through a REST API endpoint.

**Endpoint:**

```http
GET /api/v2/products/distro
```

**Local Development URL:**

```text
http://localhost:5002/api/v2/products/distro
```

The server loads `vendor_b.json` when it starts and returns the loaded dataset as a JSON response.

### 4. Database Synchronization

The integration service uses the `pg` package to establish a connection with PostgreSQL hosted on Neon.

The synchronization process includes:

1. Establishing a database connection.
2. Reading vendor datasets.
3. Mapping and normalizing product information.
4. Clearing existing product records.
5. Inserting normalized product records into the database.
6. Closing the database connection.

Parameterized SQL queries are used to insert product records.

```sql
INSERT INTO products (
    id_produk,
    nama_produk,
    harga_final,
    stok_status,
    sumber_vendor,
    kategori
)
VALUES ($1, $2, $3, $4, $5, $6);
```

---

## Database Structure

The integration service expects a PostgreSQL table named `products` with the following fields:

| Column | Description |
|---|---|
| `id_produk` | Product identifier |
| `nama_produk` | Product name |
| `harga_final` | Final product price |
| `stok_status` | Product availability status |
| `sumber_vendor` | Vendor source |
| `kategori` | Product category |

---

## Project Structure

```text
banyuwangi-integrator/
│
├── index.js
│   └── Main data integration process
│
├── server.js
│   └── Vendor B REST API service
│
├── vendor_a.json
│   └── Vendor A sample dataset
│
├── vendor_b.json
│   └── Vendor B sample dataset
│
├── vendor_c.json
│   └── Vendor C sample dataset
│
├── package.json
│   └── Project dependencies and scripts
│
├── package-lock.json
│   └── Dependency lockfile
│
├── .env.local
│   └── Database connection configuration
│
└── .gitignore
    └── Files excluded from version control
```

---

## Getting Started

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Git
- PostgreSQL database (Neon recommended)

### 1. Clone Repository

```bash
git clone https://github.com/izzah-oss/banyuwangi-integrator.git
```

### 2. Navigate to Project Directory

```bash
cd banyuwangi-integrator
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory.

```env
DATABASE_URL=your_neon_database_connection_string
```

Replace the placeholder with your actual Neon PostgreSQL connection string.

**Important:** Never expose database credentials or commit `.env.local` to a public repository.

### 5. Prepare Vendor Data

Place the required vendor JSON files in the project root directory:

```text
vendor_a.json
vendor_b.json
vendor_c.json
```

Ensure the data structure matches the fields expected by the integration functions.

### 6. Run Data Integration

```bash
npm start
```

This command executes `index.js` and starts the database integration process.

### 7. Run Vendor B API

In a separate terminal:

```bash
node server.js
```

The API will be available at:

```text
http://localhost:5002/api/v2/products/distro
```

### 8. Development Mode

Run the integration service with Nodemon:

```bash
npm run dev
```

---

## Environment Configuration

| Variable | Description |
|---|---|
| `DATABASE_URL` | Neon PostgreSQL connection string |

The application uses `dotenv` to load database configuration from `.env.local`.

---

## Engineering Concepts Demonstrated

This project demonstrates practical backend engineering concepts, including:

- **Data Integration:** Processing product information from different vendor sources.
- **Data Transformation:** Converting inconsistent vendor data into standardized records.
- **Data Normalization:** Maintaining consistent product attributes and values.
- **REST API Development:** Exposing vendor product information through HTTP endpoints.
- **Database Management:** Connecting and synchronizing records with PostgreSQL.
- **Environment Configuration:** Managing database credentials securely.
- **Backend Architecture:** Separating data integration logic from API service logic.

---

## Project Information

| Category | Details |
|---|---|
| Project Name | Banyuwangi Integrator |
| Project Type | Backend & Data Integration |
| Language | JavaScript |
| Runtime | Node.js |
| Framework | Express.js |
| Database | PostgreSQL (Neon) |
| API Architecture | REST API |
| Deployment Platform | Vercel |
| Repository | GitHub |

---

## Author

**izzah-oss**

Backend Development & Data Integration Project

- GitHub: [@izzah-oss](https://github.com/izzah-oss)
- Repository: [Banyuwangi Integrator](https://github.com/izzah-oss/banyuwangi-integrator)
- Live Deployment: [banyuwangi-integrator.vercel.app](https://banyuwangi-integrator.vercel.app)

---

*Developed as a practical implementation of backend development, REST API integration, data transformation, and relational database management.*
