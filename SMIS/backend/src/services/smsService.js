const sendSMS = async ({ provider, apiKey, from, to, message }) => {
  if (provider === 'twilio') {
    const url = `https://api.twilio.com/2010-04-01/Accounts/${process.env.TWILIO_ACCOUNT_SID}/Messages.json`;
    const body = new URLSearchParams({
      From: from,
      To: to,
      Body: message
    });
    const credentials = Buffer.from(`${process.env.TWILIO_ACCOUNT_SID}:${process.env.TWILIO_API_KEY}`).toString('base64');
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${credentials}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body
    });
    return response.json();
  }

  if (provider === 'africastalking') {
    const response = await fetch('https://api.africastalking.com/version1/messaging', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'apiKey': apiKey,
        'Accept': 'application/json'
      },
      body: new URLSearchParams({
        username: process.env.AT_USERNAME,
        to,
        message,
        from
      })
    });
    return response.json();
  }

  throw new Error('Unsupported SMS provider');
};

module.exports = { sendSMS };
