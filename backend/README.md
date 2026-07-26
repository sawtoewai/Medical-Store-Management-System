Backend


## 🚀 Features

- **Authentication:** Secured with JWT (JSON Web Tokens) using `rest_framework_simplejwt`.
- **Company Management:** Full CRUD operations for pharmaceutical companies and their banking details.
- **Medicine & Inventory Management:** Track medicines, medicine categories, ingredients/salts, and automatically deduct stock upon sales.
- **Employee Management:** Track employee profiles, salaries, and bank records.
- **Billing System:** Generate customer invoices/bills and handle stock transactions seamlessly.
- **Dashboard Summary Analytics:** Provides comprehensive financial breakdowns (Total Sales, Total Buy, Net Profit, Expiring Medicines within 7 days, and Daily Profit Charts).

---

## 🛠️ Tech Stack

- **Backend Framework:** Django 4.2.x & Django REST Framework (DRF)
- **Authentication:** JWT (JSON Web Tokens)
- **Database:** SQLite3 (Development default)
- **Cross-Origin Resource Sharing:** Django CORS Headers (Configured for React frontend on `http://localhost:3000`)

---

## 📋 Prerequisites

Make sure you have the following installed on your local machine:
- Python 3.8 or higher
- `pip` (Python package installer)

---

## ⚙️ Installation & Setup Guide

Follow these steps to setup the project locally on your system (e.g., macOS / Windows):

### 1. Clone the Repository
```bash
git clone [https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPOSITORY_NAME.git](https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPOSITORY_NAME.git)
cd YOUR_REPOSITORY_NAME

# On macOS/Linux
python3 -m venv venv
source venv/bin/activate

# On Windows
python -m venv venv
venv\Scripts\activate

pip install -r requirements.txt

python manage.py makemigrations
python manage.py migrate

python manage.py createsuperuser

python manage.py runserver
