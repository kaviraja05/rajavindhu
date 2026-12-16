const sql = require('mssql');

const config = {
  server: process.env.DB_SERVER || 's32.winhost.com',
  database: process.env.DB_DATABASE || 'DB_183133_rajavindhu',
  user: process.env.DB_USER || '',
  password: process.env.DB_PASSWORD || '',
  options: {
    encrypt: process.env.DB_ENCRYPT === 'true',
    trustServerCertificate: process.env.DB_TRUST_CERT !== 'false',
    enableArithAbort: true
  },
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000
  }
};

let poolPromise = null;

async function getPool() {
  if (!poolPromise) {
    poolPromise = sql.connect(config).catch((err) => {
      poolPromise = null;
      throw err;
    });
  }
  return poolPromise;
}

/**
 * Formats mssql recordsets into ASP.NET DataSet JSON:
 * { Table: [...], Table1: [...], Table2: [...] }
 */
function formatDataSet(recordsets) {
  const result = {};
  (recordsets || []).forEach((rows, idx) => {
    const key = idx === 0 ? 'Table' : `Table${idx}`;
    result[key] = rows || [];
  });
  return result;
}

/**
 * Executes a SQL Server stored procedure with named parameters.
 * @param {string} spName
 * @param {Array<{name: string, type: string, value: any}>} params
 * @param {'DataSet'|'DataTable'|'List'|'Scalar'} returnKind
 */
async function execStoredProc(spName, params = [], returnKind = 'DataSet') {
  const pool = await getPool();
  const request = pool.request();

  for (const p of params) {
    const paramName = p.name.startsWith('@') ? p.name.slice(1) : p.name;
    const val = p.value === undefined ? null : p.value;
    request.input(paramName, mapSqlType(p.type), val);
  }

  const res = await request.execute(spName);

  if (returnKind === 'DataTable' || returnKind === 'List') {
    return (res.recordsets && res.recordsets[0]) || [];
  }
  if (returnKind === 'Scalar') {
    const first = res.recordset && res.recordset[0];
    if (!first) return 0;
    const keys = Object.keys(first);
    return keys.length ? first[keys[0]] : 0;
  }
  return formatDataSet(res.recordsets);
}

function mapSqlType(typeName) {
  switch ((typeName || '').toLowerCase()) {
    case 'int':
      return sql.Int;
    case 'bigint':
      return sql.BigInt;
    case 'decimal':
    case 'numeric':
      return sql.Decimal(18, 2);
    case 'bit':
      return sql.Bit;
    case 'datetime':
    case 'date':
      return sql.DateTime;
    case 'float':
      return sql.Float;
    case 'nvarchar':
      return sql.NVarChar(sql.MAX);
    case 'varchar':
    default:
      return sql.VarChar(sql.MAX);
  }
}

module.exports = {
  sql,
  getPool,
  formatDataSet,
  execStoredProc
};
