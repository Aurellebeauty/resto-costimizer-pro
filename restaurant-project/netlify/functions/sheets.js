// netlify/functions/sheets.js
// This file runs on Netlify's server — Google Sheets URL is NEVER exposed to browser

const SHEETS_URL = process.env.SHEETS_URL; // Set in Netlify Environment Variables

exports.handler = async function(event, context) {
  // Only allow POST
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const data = JSON.parse(event.body);

    // Verify request has required fields
    if (!data.invoiceId || !data.tableNum) {
      return { statusCode: 400, body: JSON.stringify({ status: 'error', msg: 'Missing fields' }) };
    }

    // Forward to Google Sheets (URL is secret — only on server)
    if (!SHEETS_URL) {
      return { statusCode: 200, body: JSON.stringify({ status: 'ok', note: 'No sheets configured' }) };
    }

    const response = await fetch(SHEETS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ status: 'ok' })
    };

  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ status: 'error', msg: err.message })
    };
  }
};
