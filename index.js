const axios = require('axios');
const AWS = require('aws-sdk');
const sns = new AWS.SNS();

const snsTopicArn = 'arn:aws:sns:ap-south-1:010438510130:kowshik_sns'; // Replace with your SNS topic ARN

exports.handler = async (event) => {
    console.log("Event received:", JSON.stringify(event, null, 2));
    let body = event.body;

    // Check if event.body exists and is a string, then try to parse it
    if (typeof body === 'string') {
        try {
            body = JSON.parse(event.body);
        } catch (error) {
            console.error("JSON parsing error:", error);
            await sendSnsMessage("Invalid JSON input error: " + error.message); // SNS on error
            return {
                statusCode: 400,
                headers: {
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Headers": "Content-Type",
                },
                body: JSON.stringify({ message: "Invalid JSON input" }),
            };
        }
    }

    // Ensure that the body has a 'ticker' field
    const ticker = body.symbol;  // Modify according to the key in the incoming request
    if (!ticker) {
        await sendSnsMessage("Missing ticker error: Symbol is required");
        return {
            statusCode: 400,
            headers: {
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Headers": "Content-Type",
            },
            body: JSON.stringify({ message: "Symbol is required" }),
        };
    }

    // Add your auth token here
    const authToken = '606d0cd5c8msh3e566b2f893ab75p11be2ajsn5613b1237850'; // Replace with your actual token

    try {
        const response = await axios.get(https://query1.finance.yahoo.com/v8/finance/chart/${ticker}?range=1y&interval=1d, {
            headers: {
                'Authorization': Bearer ${authToken} // Include the auth token in the headers
            }
        });
        const data = response.data.chart.result[0];

        const quote = data.indicators.quote[0];
        const currentPrice = quote.close[quote.close.length - 1];
        const openPrice = quote.open[quote.open.length - 1];

        await sendSnsMessage(Stock Data: Symbol ${ticker}, Current Price: ${currentPrice}, Open Price: ${openPrice}); // SNS on success

        return {
            statusCode: 200,
            headers: {
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Headers": "Content-Type",
            },
            body: JSON.stringify({ currentPrice, openPrice }),
        };
    } catch (error) {
        await sendSnsMessage("Error retrieving stock data: " + error.message); // SNS on failure
        return {
            statusCode: 500,
            headers: {
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Headers": "Content-Type",
            },
            body: JSON.stringify({ message: "Error retrieving stock data", error: error.message }),
        };
    }
};

// Helper function to send SNS messages
async function sendSnsMessage(message) {
    const params = {
        Message: message,
        TopicArn: snsTopicArn
    };
    
    try {
        await sns.publish(params).promise();
        console.log("SNS message sent:", message);
    } catch (error) {
        console.error("Error sending SNS message:", error);
    }
}