const { sql, getPool, formatDataSet, execStoredProc } = require('../config/db');
const retailMap = require('./retailMap.json');

async function saveOrder(model) {
  const tvp = new sql.Table('dbo.RV_OrderLineType');
  tvp.columns.add('ProductCode', sql.VarChar(100));
  tvp.columns.add('ItemCode', sql.VarChar(100));
  tvp.columns.add('ProductName', sql.VarChar(255));
  tvp.columns.add('Qty', sql.Int);
  tvp.columns.add('Rate', sql.Decimal(18, 2));
  tvp.columns.add('GSTRate', sql.Decimal(18, 2));
  tvp.columns.add('GSTAmount', sql.Decimal(18, 2));
  tvp.columns.add('Amount', sql.Decimal(18, 2));

  const lines = Array.isArray(model.Lines) ? model.Lines : [];
  for (const line of lines) {
    tvp.rows.add(
      line.ProductCode || '',
      line.ItemCode || '',
      line.Name || line.ProductName || '',
      Number(line.Qty || 0),
      Number(line.Rate || 0),
      Number(line.GSTRate || 0),
      Number(line.GSTAmount || 0),
      Number(line.Amount || 0)
    );
  }

  const pool = await getPool();
  const request = pool.request();
  request.input('OrderId', sql.VarChar(100), model.OrderId || '');
  request.input('PaymentMethod', sql.VarChar(100), model.PaymentMethod || '');
  request.input('OrderMode', sql.VarChar(100), model.OrderMode || '');
  request.input('CustomerName', sql.VarChar(255), model.CustomerName || '');
  request.input('CustomerAddress', sql.VarChar(sql.MAX), model.CustomerAddress || '');
  request.input('SubTotal', sql.Decimal(18, 2), Number(model.SubTotal || 0));
  request.input('GSTLabel', sql.VarChar(100), model.GSTLabel || '');
  request.input('GST', sql.Decimal(18, 2), Number(model.GST || 0));
  request.input('TotalAmount', sql.Decimal(18, 2), Number(model.TotalAmount || 0));
  request.input('Lines', tvp);

  const result = await request.execute('RV_SaveOrder');
  return formatDataSet(result.recordsets);
}

async function executeMappedProcedure(spName, spParams, returnKind) {
  return execStoredProc(spName, spParams, returnKind);
}

module.exports = {
  retailMap,
  saveOrder,
  executeMappedProcedure
};
