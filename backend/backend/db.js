const { Pool } = require('pg');

// In a real application, these credentials would come from environment variables
// For Gitpod, you might use Gitpod environment variables or a .env file (excluded from git)
const pool = new Pool({
  user: 'your_db_user',      // e.g., 'gitpod' if using Gitpod's default PG
  host: 'localhost',          // or the Gitpod service name for PG
  database: 'your_db_name',   // e.g., 'gitpod'
  password: 'your_db_password', // e.g., '' for Gitpod's default PG
  port: 5432,
});

pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
  process.exit(-1);
});

module.exports = {
  query: (text, params) => pool.query(text, params),
};
