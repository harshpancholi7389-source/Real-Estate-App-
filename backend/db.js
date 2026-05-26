const mysql = require('mysql2')

const pool = mysql.createPool({
  host: 'mysql',
  user: 'root',
  password: 'root123',
  database: 'realestate'
})

pool.getConnection((err, connection) => {
  if (err) {
    console.log(err)
  } else {
    console.log('Database connected successfully')
    connection.release()
  }
})

module.exports = pool
