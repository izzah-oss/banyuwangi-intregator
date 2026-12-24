# Banyuwangi Integrator

### Multi-Vendor Product Data Integration & System Interoperability

[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Node.js](https://img.shields.io/badge/Node.js-Runtime-339933?logo=nodedotjs)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express.js-Framework-black?logo=express)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql)](https://www.postgresql.org/)
[![Neon](https://img.shields.io/badge/Neon-Cloud%20Database-00E599?logo=neon)](https://neon.tech/)
[![Vercel](https://img.shields.io/badge/Deployment-Vercel-black?logo=vercel)](https://vercel.com/)

**Banyuwangi Integrator** is a backend engineering project focused on multi-vendor data integration and system interoperability.

The project demonstrates how product information from different vendor systems can be accessed through independent REST APIs, transformed into a standardized data structure, and synchronized into a centralized database.

Built with **Node.js, Express.js, JavaScript, and PostgreSQL (Neon)**, this project addresses data inconsistencies across vendor platforms through data mapping, normalization, and integration workflows.

---

## Live Application

🌐 **Production Deployment:**  
https://banyuwangi-integrator.vercel.app

📂 **Main Repository:**  
https://github.com/izzah-oss/banyuwangi-integrator

## Project Ecosystem

This project consists of three independent repositories working within one multi-vendor integration ecosystem.

| Component | Repository | Main Responsibility |
|---|---|---|
| Vendor A API | [vendorA](https://github.com/izzah-oss/vendorA) | Provides legacy-format product data |
| Vendor B API | [vendor-b](https://github.com/izzah-oss/vendor-b) | Provides standardized-format product data |
| Main Integrator | [banyuwangi-integrator](https://github.com/izzah-oss/banyuwangi-integrator) | Processes and normalizes vendor data |

---

## Problem Statement

In a multi-vendor marketplace environment, different vendors often maintain their own data structures, field naming conventions, and data types.

For example:

- Vendor A represents product prices as strings.
- Vendor B represents product prices as numeric values.
- Vendor A uses text-based stock descriptions.
- Vendor B uses Boolean values to represent product availability.

These differences create interoperability challenges when combining product information into a centralized database.

Banyuwangi Integrator demonstrates an approach to addressing these challenges through independent API services and a centralized data normalization workflow.

---

## System Architecture

The system is designed around three main components:

### 1. Vendor A Service

An Express.js REST API connected to PostgreSQL (Neon), providing product information from the `products_vendor_a` table.

### 2. Vendor B Service

An Express.js REST API connected to PostgreSQL (Neon), providing product information from the `products_vendor_b` table.

### 3. Central Integration Service

A Node.js application responsible for consuming vendor datasets, mapping different data structures, normalizing product attributes, and synchronizing processed records into a centralized PostgreSQL database.

### Architecture Diagram

```text
                MULTI-VENDOR ECOSYSTEM
                           |
              +------------+------------+
              |                         |
              v                         v
       +-------------+           +-------------+
       |  VENDOR A   |           |  VENDOR B   |
       |  REST API   |           |  REST API   |
       +-------------+           +-------------+
              |                         |
              v                         v
       +-------------+           +-------------+
       | Neon DB     |           | Neon DB     |
       | products_   |           | products_   |
       | vendor_a    |           | vendor_b    |
       +-------------+           +-------------+
              |                         |
              +------------+------------+
                           |
                           v
                +----------------------+
                |  DATA INTEGRATION    |
                |  NODE.JS SERVICE     |
                +----------------------+
                           |
                           v
                +----------------------+
                |  DATA MAPPING        |
                |  NORMALIZATION       |
                |  TRANSFORMATION      |
                +----------------------+
                           |
                           v
                +----------------------+
                | STANDARDIZED PRODUCT |
                | DATA STRUCTURE       |
                +----------------------+
                           |
                           v
                +----------------------+
                | CENTRAL DATABASE     |
                | POSTGRESQL (NEON)    |
                +----------------------+
```

*The diagram represents the intended integration architecture. The current integration script still uses local JSON input files; direct API consumption from both vendor services is a subsequent integration step.*

---

## Vendor API Documentation

### Vendor A — Legacy Product API

**Repository:** [github.com/izzah-oss/vendorA](https://github.com/izzah-oss/vendorA)

Vendor A provides product information through an Express.js API connected to Neon PostgreSQL.

**Technology Stack:**
- Node.js
- Express.js
- PostgreSQL
- Neon
- node-postgres (`pg`)
- dotenv
- CORS

**Available Endpoints**

| Method | Endpoint | Description |
|---|---|---|
| GET | `/status` | Checks API availability |
| GET | `/products/legacy` | Retrieves Vendor A products |

**Product Endpoint**

```http
GET /products/legacy
```

**Data Source:**

```sql
SELECT kd_produk, nm_brg, hrg, ket_stok
FROM products_vendor_a
ORDER BY kd_produk ASC;
```

**Example JSON Response**

```json
[
  {
    "kd_produk": "A001",
    "nm_brg": "Sample Product",
    "hrg": "150000",
    "ket_stok": "Tersedia"
  }
]
```

Vendor A uses a legacy-style product structure, where price and stock information are represented as strings.

---

### Vendor B — Standard Product API

**Repository:** [github.com/izzah-oss/vendor-b](https://github.com/izzah-oss/vendor-b)

Vendor B provides product information through an Express.js API connected to Neon PostgreSQL.

**Technology Stack:**
- Node.js
- Express.js
- PostgreSQL
- Neon
- node-postgres (`pg`)
- dotenv
- CORS

**Available Endpoints**

| Method | Endpoint | Description |
|---|---|---|
| GET | `/status` | Checks API availability |
| GET | `/products/standard` | Retrieves Vendor B products |

**Product Endpoint**

```http
GET /products/standard
```

**Data Source:**

```sql
SELECT sku, "productName", price, "isAvailable"
FROM products_vendor_b
ORDER BY sku ASC;
```

**Example JSON Response**

```json
[
  {
    "sku": "B001",
    "productName": "Sample Product",
    "price": 150000,
    "isAvailable": true
  }
]
```

Vendor B uses a standardized product structure with numeric price values and Boolean stock availability.

---

## Data Interoperability & Normalization

One of the core objectives of this project is to transform different vendor data formats into a unified product structure.

### Vendor Data Comparison

| Attribute | Vendor A | Vendor B |
|---|---|---|
| Product ID | `kd_produk` | `sku` |
| Product Name | `nm_brg` | `productName` |
| Price | `hrg` (String) | `price` (Number) |
| Stock | `ket_stok` (String) | `isAvailable` (Boolean) |

### Standardized Data Structure

The integration service uses a unified product structure:

| Field | Description |
|---|---|
| `id_produk` | Product identifier |
| `nama_produk` | Product name |
| `harga_final` | Final product price |
| `stok_status` | Standardized stock status |
| `sumber_vendor` | Vendor source |
| `kategori` | Product category |

### Transformation Logic

**1. Field Mapping**

Maps vendor-specific field names into standardized product attributes.

**2. Price Normalization**

Converts string-based price values into integers and applies a 10% discount in the current Vendor A mapping implementation.

```javascript
const DISCOUNT = 0.10;

const originalPrice = parseInt(item.hrg);
const finalPrice = Math.round(
    originalPrice * (1 - DISCOUNT)
);
```

**3. Stock Normalization**

Converts different stock representations into standardized values:

- `Tersedia`
- `Habis`

**4. Database Synchronization**

Stores normalized product records in the centralized PostgreSQL database using parameterized SQL queries.

---

## Database Architecture

The project uses PostgreSQL hosted on Neon for cloud-based relational data management.

| Database Table | Responsibility |
|---|---|
| `products_vendor_a` | Stores Vendor A source data |
| `products_vendor_b` | Stores Vendor B source data |
| `products` | Stores normalized product records |

The vendor-specific tables preserve their respective data structures, while the centralized `products` table represents the standardized data model.

---

## Main Integration Workflow

The integration process is organized into three primary stages.

### 01. Data Consumption

Retrieves product datasets from vendor sources.

### 02. Mapping & Normalization

Transforms vendor-specific attributes into a standardized schema, including price conversion, discount calculations, and stock normalization.

### 03. Database Synchronization

Stores the resulting standardized product records in the centralized PostgreSQL database.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| JavaScript | Programming language |
| Node.js | Backend runtime |
| Express.js | REST API framework |
| PostgreSQL | Relational database |
| Neon | Cloud database hosting |
| node-postgres | Database connectivity |
| Axios | HTTP client dependency |
| dotenv | Environment configuration |
| CORS | Cross-origin resource sharing |
| JSON | Data interchange format |
| Nodemon | Development utility |
| Vercel | Application deployment |
| Git & GitHub | Version control |

---

## Getting Started

### Prerequisites

- Node.js
- npm
- Git
- Neon PostgreSQL account

### 1. Clone Main Repository

```bash
git clone https://github.com/izzah-oss/banyuwangi-integrator.git
cd banyuwangi-integrator
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file:

```env
DATABASE_URL=your_neon_database_connection_string
```

### 4. Run Integration Service

```bash
npm start
```

### 5. Run Vendor A Service

```bash
git clone https://github.com/izzah-oss/vendorA.git
cd vendorA
npm install
npm start
```

Configure the database connection required by `db.js`.

Default port: `3001`.

### 6. Run Vendor B Service

```bash
git clone https://github.com/izzah-oss/vendor-b.git
cd vendor-b
npm install
npm start
```

Configure the database connection required by `db.js`.

Default port: `3002`.

---

## Engineering Highlights

This project demonstrates practical implementation of:

- **System Interoperability:** Integrating different vendor data structures.
- **REST API Development:** Building independent API services using Express.js.
- **Data Integration:** Processing product information from multiple sources.
- **Data Mapping:** Converting vendor-specific fields into a unified schema.
- **Data Transformation:** Standardizing prices and stock information.
- **Database Integration:** Connecting independent backend services to PostgreSQL.
- **Cloud Database Management:** Using Neon for hosted relational databases.
- **Backend Architecture:** Separating vendor services from centralized integration logic.

---

## Project Information

| Attribute | Details |
|---|---|
| Project Name | Banyuwangi Integrator |
| Project Category | Backend Development & System Interoperability |
| Programming Language | JavaScript |
| Runtime | Node.js |
| Framework | Express.js |
| Database | PostgreSQL (Neon) |
| Architecture | Multi-Service REST API |
| Data Format | JSON |
| Deployment | Vercel |
| Version Control | GitHub |

---

## Author

**izzah-oss**

Backend Development & System Integration Project

- GitHub: [@izzah-oss](https://github.com/izzah-oss)
- Main Project: [Banyuwangi Integrator](https://github.com/izzah-oss/banyuwangi-integrator)
- Vendor A: [Vendor A API](https://github.com/izzah-oss/vendorA)
- Vendor B: [Vendor B API](https://github.com/izzah-oss/vendor-b)
- Live Application: [Banyuwangi Integrator](https://banyuwangi-integrator.vercel.app)

---

*Developed to demonstrate backend engineering, REST API development, system interoperability, data normalization, and multi-source database integration.*
