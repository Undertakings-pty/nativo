/* Nativo — esquema de base de datos (SQL Server 2019+) */
IF DB_ID(N'Nativo') IS NULL
    CREATE DATABASE Nativo;
GO
USE Nativo;
GO

IF OBJECT_ID(N'dbo.categories', N'U') IS NULL
CREATE TABLE dbo.categories (
    id          INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_categories PRIMARY KEY,
    slug        NVARCHAR(80)  NOT NULL CONSTRAINT UQ_categories_slug UNIQUE,
    name        NVARCHAR(120) NOT NULL,
    description NVARCHAR(400) NULL,
    sortOrder   INT NOT NULL CONSTRAINT DF_categories_sortOrder DEFAULT 0
);
GO

IF OBJECT_ID(N'dbo.products', N'U') IS NULL
CREATE TABLE dbo.products (
    id             INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_products PRIMARY KEY,
    slug           NVARCHAR(120) NOT NULL CONSTRAINT UQ_products_slug UNIQUE,
    sku            NVARCHAR(40)  NOT NULL CONSTRAINT UQ_products_sku UNIQUE,
    name           NVARCHAR(160) NOT NULL,
    tagline        NVARCHAR(240) NOT NULL,
    description    NVARCHAR(MAX) NOT NULL,
    price          DECIMAL(10,2) NOT NULL CONSTRAINT CK_products_price CHECK (price >= 0),
    compareAtPrice DECIMAL(10,2) NULL,
    sizeLabel      NVARCHAR(40)  NOT NULL,
    visual         NVARCHAR(40)  NOT NULL,
    highlights     NVARCHAR(MAX) NOT NULL, -- arreglo JSON
    ingredients    NVARCHAR(MAX) NOT NULL,
    howToUse       NVARCHAR(MAX) NOT NULL,
    stock          INT NOT NULL CONSTRAINT DF_products_stock DEFAULT 0
                       CONSTRAINT CK_products_stock CHECK (stock >= 0),
    featured       BIT NOT NULL CONSTRAINT DF_products_featured DEFAULT 0,
    active         BIT NOT NULL CONSTRAINT DF_products_active DEFAULT 1,
    categoryId     INT NOT NULL CONSTRAINT FK_products_category REFERENCES dbo.categories(id),
    createdAt      DATETIME2 NOT NULL CONSTRAINT DF_products_createdAt DEFAULT SYSUTCDATETIME()
);
GO

IF OBJECT_ID(N'dbo.contact_messages', N'U') IS NULL
CREATE TABLE dbo.contact_messages (
    id        INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_contact_messages PRIMARY KEY,
    name      NVARCHAR(120) NOT NULL,
    email     NVARCHAR(200) NOT NULL,
    phone     NVARCHAR(40)  NULL,
    subject   NVARCHAR(160) NOT NULL,
    message   NVARCHAR(MAX) NOT NULL,
    createdAt DATETIME2 NOT NULL CONSTRAINT DF_contact_messages_createdAt DEFAULT SYSUTCDATETIME()
);
GO

IF OBJECT_ID(N'dbo.orders', N'U') IS NULL
CREATE TABLE dbo.orders (
    id           INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_orders PRIMARY KEY,
    code         NVARCHAR(20)  NOT NULL CONSTRAINT UQ_orders_code UNIQUE,
    customerName NVARCHAR(120) NOT NULL,
    email        NVARCHAR(200) NOT NULL,
    phone        NVARCHAR(40)  NOT NULL,
    address      NVARCHAR(300) NOT NULL,
    city         NVARCHAR(120) NOT NULL,
    subtotal     DECIMAL(10,2) NOT NULL,
    shipping     DECIMAL(10,2) NOT NULL,
    total        DECIMAL(10,2) NOT NULL,
    status       NVARCHAR(20)  NOT NULL CONSTRAINT DF_orders_status DEFAULT N'pending',
    createdAt    DATETIME2 NOT NULL CONSTRAINT DF_orders_createdAt DEFAULT SYSUTCDATETIME()
);
GO

IF OBJECT_ID(N'dbo.order_items', N'U') IS NULL
CREATE TABLE dbo.order_items (
    id          INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_order_items PRIMARY KEY,
    orderId     INT NOT NULL CONSTRAINT FK_order_items_order REFERENCES dbo.orders(id) ON DELETE CASCADE,
    productId   INT NOT NULL,
    productName NVARCHAR(160) NOT NULL,
    unitPrice   DECIMAL(10,2) NOT NULL,
    quantity    INT NOT NULL CONSTRAINT CK_order_items_quantity CHECK (quantity > 0)
);
GO

IF OBJECT_ID(N'dbo.customers', N'U') IS NULL
CREATE TABLE dbo.customers (
    id        INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_customers PRIMARY KEY,
    name      NVARCHAR(120) NOT NULL,
    email     NVARCHAR(200) NOT NULL CONSTRAINT UQ_customers_email UNIQUE,
    birthDate DATE NOT NULL,
    phone     NVARCHAR(40) NOT NULL,
    createdAt DATETIME2 NOT NULL CONSTRAINT DF_customers_createdAt DEFAULT SYSUTCDATETIME()
);
GO
