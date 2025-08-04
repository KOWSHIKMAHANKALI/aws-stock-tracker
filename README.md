# 📈 Stock Price Tracker Web Application

A full-stack, serverless **Stock Price Tracker** that enables users to monitor real-time stock prices, make virtual investments, and view historical performance. Built using **AWS Lambda**, **API Gateway**, **SNS**, **S3**, **Node.js**, and **a modern HTML/CSS/JS frontend**.

---

## 🚀 Features

### 🖥️ Front-End
- **Real-Time Price Updates**: Pulls stock data from Yahoo Finance API.
- **Interactive Charts**: Visualize trends using Chart.js.
- **Virtual Buy/Sell**: Simulate transactions with balance updates.
- **Investment History**: Log and display transaction history.
- **Responsive UI**: Built with HTML, CSS, and JavaScript.

### 🔧 Back-End (AWS Lambda)
- Fetches live stock data using Axios.
- Handles buy/sell operations and balance logic.
- Sends SNS alerts on key operations or errors.

### 🌐 Cloud Services
- **API Gateway**: Manages RESTful endpoints.
- **AWS Lambda**: Executes logic serverlessly.
- **AWS S3 & CloudFront**: Hosts frontend for global distribution.
- **SNS**: Sends alerts for success/failure notifications.
- **CloudWatch**: Logs and monitors API/Lambda execution.

---

## 🧱 Architecture

![Architecture Diagram Placeholder](#) <!-- You can upload your architecture image and link it -->

1. User interacts with static frontend hosted on **S3 + CloudFront**.
2. Frontend sends API requests via **API Gateway** to **AWS Lambda**.
3. Lambda fetches data from **Yahoo Finance API**, processes it, and returns results.
4. **SNS** triggers messages on success/failure.
5. **CloudWatch** monitors backend behavior.

---

## 🧑‍💻 Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript, Chart.js
- **Backend**: Node.js, Axios
- **Cloud**: AWS Lambda, API Gateway, S3, SNS, CloudWatch, IAM

---

## 📂 Project Structure

aws-stock-tracker/
├── index.js # AWS Lambda function
├── index.html # Frontend UI
├── .gitignore
├── README.md

📢 Notifications
Alerts on success/failure via AWS SNS.

Useful for monitoring, debugging, and logging.

📜 References
Yahoo Finance API Docs

AWS Lambda Documentation

Chart.js Documentation

Axios Docs

👨‍💻 Contributors
Kowshik Mahankali – Backend, AWS integration & Deployment

Bhargav Krishna Keerthi – Frontend UI & Visualization