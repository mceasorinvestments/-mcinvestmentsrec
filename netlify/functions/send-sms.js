exports.handler = async (event) => {
  try {
    var body = JSON.parse(event.body || '{}');
    var to = body.to || body.number;
    var message = body.message || body.msg;
    var key = process.env.BULKSMS_API_KEY || '';
    if (!key) return { statusCode: 500, body: 'No BULKSMS_API_KEY in Netlify Env Vars' };
    if (!to || !message) return { statusCode: 400, body: 'Missing to/message' };
    var r = await fetch('https://app.bulksmsug.com/api/v1/send-sms', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ number: String(to), message: String(message) })
    });
    var txt = await r.text();
    return { statusCode: r.ok ? 200 : 500, body: txt };
  } catch (e) { return { statusCode: 500, body: String(e) }; }
};
