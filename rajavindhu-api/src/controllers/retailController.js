const crypto = require('crypto');
const retailModel = require('../models/retailModel');

function readParam(req, name, fallback = undefined) {
  const lower = name.toLowerCase();
  for (const src of [req.query, req.body]) {
    if (src && typeof src === 'object') {
      for (const k of Object.keys(src)) {
        if (k.toLowerCase() === lower) return src[k];
      }
    }
  }
  return fallback;
}

exports.getIPAddress = (req, res) => {
  const fwd = req.headers['x-forwarded-for'];
  const ip = (typeof fwd === 'string' && fwd.split(',')[0].trim()) || req.socket.remoteAddress || '127.0.0.1';
  res.json(ip);
};

exports.maDecrypt = (req, res) => {
  const val = readParam(req, 'Value', '') || readParam(req, 'val', '');
  try {
    const key = Buffer.from(process.env.AES_KEY || 'Retail_RajaVndu_15082025', 'utf8').slice(0, 16);
    const iv = Buffer.from(process.env.AES_IV || 'ASSS221120162211', 'utf8').slice(0, 16);
    const decipher = crypto.createDecipheriv('aes-128-cbc', key, iv);
    let decrypted = decipher.update(String(val), 'base64', 'utf8');
    decrypted += decipher.final('utf8');
    res.json(decrypted);
  } catch (err) {
    res.status(400).json({ error: 'Decrypt failed', message: err.message });
  }
};

exports.rvOrder = async (req, res) => {
  try {
    const data = await retailModel.saveOrder(req.body || {});
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.razorpayCreateOrder = async (req, res) => {
  try {
    const amount = readParam(req, 'amount', '0');
    const receipt = readParam(req, 'receipt', '');
    const notes_key_1 = readParam(req, 'notes_key_1', '');
    const notes_key_2 = readParam(req, 'notes_key_2', '');

    const authBasic = process.env.RAZORPAY_AUTH_BASIC || '';
    if (!authBasic) return res.status(500).json({ error: 'RAZORPAY_AUTH_BASIC not configured in .env' });

    const response = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${authBasic}`
      },
      body: JSON.stringify({
        amount: String(amount),
        currency: 'INR',
        receipt: String(receipt),
        notes: { notes_key_1, notes_key_2 }
      })
    });
    const text = await response.text();
    res.json(text);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.delhiveryCalculateCost = async (req, res) => {
  try {
    const ShpPin = readParam(req, 'ShpPin', '');
    const OriginPin = readParam(req, 'OriginPin', '');
    const WeightInGrms = readParam(req, 'WeightInGrms', '500');
    const baseUrl = process.env.DELHIVERY_BASE_URL || 'https://track.delhivery.com';
    const token = process.env.DELHIVERY_API_TOKEN || '';

    const url = `${baseUrl}/api/kinko/v1/invoice/charges/.json?md=S&ss=Delivered&d_pin=${encodeURIComponent(ShpPin)}&o_pin=${encodeURIComponent(OriginPin)}&cgm=${encodeURIComponent(WeightInGrms)}&pt=Pre-paid&cod=0`;
    const response = await fetch(url, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json', Authorization: `Token ${token}` }
    });
    res.json(await response.text());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.delhiveryCalculateCostMode = async (req, res) => {
  try {
    const ShpPin = readParam(req, 'ShpPin', '');
    const OriginPin = readParam(req, 'OriginPin', '');
    const WeightInGrms = readParam(req, 'WeightInGrms', '500');
    const Mode = readParam(req, 'Mode', 'Surface');
    const md = Mode === 'Express' ? 'E' : 'S';
    const baseUrl = process.env.DELHIVERY_BASE_URL || 'https://track.delhivery.com';
    const token = process.env.DELHIVERY_API_TOKEN || '';

    const url = `${baseUrl}/api/kinko/v1/invoice/charges/.json?md=${md}&ss=Delivered&d_pin=${encodeURIComponent(ShpPin)}&o_pin=${encodeURIComponent(OriginPin)}&cgm=${encodeURIComponent(WeightInGrms)}&pt=Pre-paid&cod=0`;
    const response = await fetch(url, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json', Authorization: `Token ${token}` }
    });
    res.json(await response.text());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.delhiveryForwardShipment = async (req, res) => {
  try {
    const baseUrl = process.env.DELHIVERY_BASE_URL || 'https://track.delhivery.com';
    const token = process.env.DELHIVERY_API_TOKEN || '';
    const payload = {
      shipments: [
        {
          name: readParam(req, 'name', ''),
          add: readParam(req, 'address', ''),
          pin: readParam(req, 'pin', ''),
          city: readParam(req, 'city', ''),
          state: readParam(req, 'state', ''),
          country: readParam(req, 'country', 'India'),
          phone: readParam(req, 'phone', ''),
          order: 'Order',
          payment_mode: readParam(req, 'payment_mode', 'Prepaid'),
          return_pin: '',
          return_city: '',
          return_phone: '',
          return_add: '',
          return_state: '',
          return_country: '',
          products_desc: '',
          hsn_code: '',
          cod_amount: readParam(req, 'cod_amount', '0'),
          order_date: null,
          total_amount: '',
          seller_add: '',
          seller_name: '',
          seller_inv: '',
          quantity: '',
          waybill: '',
          shipment_width: readParam(req, 'shipment_width', ''),
          shipment_height: readParam(req, 'shipment_height', ''),
          weight: readParam(req, 'weight', ''),
          seller_gst_tin: '',
          shipping_mode: 'Express',
          address_type: ''
        }
      ],
      pickup_location: {
        name: 'VIZAG WAREHOUSE',
        add: 'MIG 58, SECOND FLOOR PENTHOUSE  Phase 3, DOCKYARD COLONY Rajeev Nagar, Kurmannapalem',
        city: 'Visakhapatnam',
        pin_code: 530046,
        country: 'India',
        phone: '9121860909'
      }
    };

    const response = await fetch(`${baseUrl}/api/cmu/create.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: `Token ${token}`
      },
      body: `format=json&data=${JSON.stringify(payload)}`
    });
    res.json(await response.text());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.checkLogin = async (req, res) => {
  try {
    const data = await retailModel.executeMappedProcedure(
      'CheckLogin_SP',
      [
        { name: '@Action', type: 'VarChar', value: readParam(req, 'Action', 'Login_Admin') },
        { name: '@Item', type: 'VarChar', value: readParam(req, 'Item', '') },
        { name: '@username', type: 'VarChar', value: readParam(req, 'username', '') },
        { name: '@password', type: 'VarChar', value: readParam(req, 'password', '') }
      ],
      'DataSet'
    );
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.sessionsInOut = async (req, res) => {
  try {
    const fwd = req.headers['x-forwarded-for'];
    const ip = (typeof fwd === 'string' && fwd.split(',')[0].trim()) || req.socket.remoteAddress || '';
    const data = await retailModel.executeMappedProcedure(
      'SessionsInOut_SP',
      [
        { name: '@action', type: 'VarChar', value: readParam(req, 'action', 'In') },
        { name: '@loginid', type: 'Int', value: Number(readParam(req, 'loginid', 0)) },
        { name: '@sesid', type: 'VarChar', value: readParam(req, 'sesid', '') },
        { name: '@ipaddress', type: 'VarChar', value: readParam(req, 'ipaddress', ip) },
        { name: '@systemname', type: 'VarChar', value: readParam(req, 'systemname', 'Web') },
        { name: '@usertype', type: 'VarChar', value: readParam(req, 'usertype', 'Admin') }
      ],
      'DataSet'
    );
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.razorpayVerify = (req, res) => {
  const orderId = readParam(req, 'razorpay_order_id', '');
  const paymentId = readParam(req, 'razorpay_payment_id', '');
  const signature = readParam(req, 'razorpay_signature', '');
  const secret = process.env.RAZORPAY_SECRET || '';
  if (!secret) {
    return res.status(400).json({ verified: false, error: 'RAZORPAY_SECRET not configured in .env' });
  }
  const expected = crypto.createHmac('sha256', secret).update(`${orderId}|${paymentId}`).digest('hex');
  return res.json({ verified: expected === signature, paymentId, orderId });
};

exports.createStoredProcHandler = (ep) => async (req, res) => {
  try {
    const spParams = ep.spParams.map((p) => {
      const cleanSqlName = p.sqlParam.replace(/^@/, '');
      let val = readParam(req, cleanSqlName);
      if (val === undefined && p.expr && /^[A-Za-z0-9_]+$/.test(p.expr)) {
        val = readParam(req, p.expr);
      }
      if (val === undefined && cleanSqlName.toLowerCase() === 'ipaddress') {
        const fwd = req.headers['x-forwarded-for'];
        val = (typeof fwd === 'string' && fwd.split(',')[0].trim()) || req.socket.remoteAddress || '';
      }
      return {
        name: p.sqlParam,
        type: p.sqlType,
        value: val === undefined ? '' : val
      };
    });

    const data = await retailModel.executeMappedProcedure(ep.spName, spParams, ep.returnKind);
    res.json(data);
  } catch (err) {
    res.status(500).json({
      error: err.message,
      action: ep.actionName,
      storedProcedure: ep.spName
    });
  }
};
