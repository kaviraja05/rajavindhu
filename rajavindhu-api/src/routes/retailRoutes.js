const express = require('express');
const retailController = require('../controllers/retailController');
const { retailMap } = require('../models/retailModel');

const router = express.Router();

// Custom controller endpoints
router.all('/GetIPAddress', retailController.getIPAddress);
router.all('/MADecrypt', retailController.maDecrypt);
router.post('/RVOrder', retailController.rvOrder);
router.post('/RazprPayCreatOrder', retailController.razorpayCreateOrder);
router.post('/DelhiveryCalculateCost', retailController.delhiveryCalculateCost);
router.post('/DelhiveryCalculateCostMode', retailController.delhiveryCalculateCostMode);
router.post('/DelhiveryForwardShipment', retailController.delhiveryForwardShipment);
router.post('/CheckLogin', retailController.checkLogin);
router.post('/SessionsInOut', retailController.sessionsInOut);
router.post('/RazorpayVerify', retailController.razorpayVerify);

// Stored-procedure mapped endpoints (416 routes from RetailController.cs)
const customSet = new Set([
  'GetIPAddress',
  'MADecrypt',
  'RVOrder',
  'RazprPayCreatOrder',
  'DelhiveryCalculateCost',
  'DelhiveryCalculateCostMode',
  'DelhiveryForwardShipment'
]);

for (const ep of retailMap) {
  if (!ep.spName || customSet.has(ep.actionName)) continue;
  customSet.add(ep.actionName);
  const handler = retailController.createStoredProcHandler(ep);
  router.post(`/${ep.actionName}`, handler);
  router.get(`/${ep.actionName}`, handler);
}

module.exports = router;
