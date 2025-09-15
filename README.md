# Spectra - Admin & Customer Management System

A simple web application for managing customers and generating certificates with separate admin and customer portals.

## What This App Does

- **Admin Portal**: Manage customers, view customer list, generate certificates
- **Customer Portal**: Register new accounts, login, view personal dashboard
- **Certificate Generation**: Admins can generate certificates for any customer
- **Secure Access**: Separate login systems for admins and customers

## Quick Start (Local)

### Prerequisites
- Docker installed on your computer

### Run the Application

1. **Download the project files**

2. **Open terminal in the project folder and run:**
   ```bash
   docker-compose up --build
   ```

3. **Wait for setup to complete** (takes 1-2 minutes)

4. **Open your browser and go to:** `http://localhost:3000`

5. **You're ready to use the app!**

### Default Login Credentials
- **Admin Username:** `admin`
- **Admin Password:** `admin123`

## How to Use

### For Admins
1. Click "Admin Login" on the home page
2. Login with admin credentials
3. **Manage Customers:**
   - View all registered customers
   - Add new customers
   - Activate/deactivate customer accounts
4. **Generate Certificates:**
   - Click "Generate Cert" button next to any customer
   - Certificate will be created with unique ID and expiry date

### For Customers
1. Click "Customer Registration" to create new account
2. Fill out the registration form
3. Click "Customer Login" to access your dashboard
4. View your account information and subscription details

## Production Deployment

### Using Docker (Recommended)

1. **On your production server, upload the project files**

2. **Update environment variables in `docker-compose.yml`:**
   ```yaml
   environment:
     JWT_SECRET: your-production-secret-key
     DB_PASSWORD: your-secure-database-password
   ```

3. **Run the application:**
   ```bash
   docker-compose up -d
   ```

4. **Your app will be available on port 3000**

### Using Cloud Services

**For AWS/Azure/GCP:**
1. Upload project files to your cloud server
2. Install Docker on the server
3. Run `docker-compose up -d`
4. Configure your domain to point to the server

**For Heroku:**
1. Connect your GitHub repository to Heroku
2. Add PostgreSQL addon
3. Deploy the application
4. Set environment variables in Heroku dashboard

## Certificate Generation Feature

**How it works:**
- Admins can generate certificates for any customer
- Each certificate gets a unique ID (format: CERT-timestamp-customerID)
- Certificates include customer name, company, issue date, and expiry date
- Certificate data is returned immediately after generation

**To generate a certificate:**
1. Login as admin
2. Go to the customers list
3. Click "Generate Cert" button next to any customer
4. Certificate details will be displayed with a unique certificate ID

## Troubleshooting

**If the app doesn't start:**
- Make sure Docker is installed and running
- Try running `docker-compose down` then `docker-compose up --build` again

**If you can't login:**
- Use the default admin credentials: admin/admin123
- For customers, make sure you've registered first

**If database issues occur:**
- Stop the app: `docker-compose down`
- Remove old data: `docker-compose down -v`
- Start fresh: `docker-compose up --build`
