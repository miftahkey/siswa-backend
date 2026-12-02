const mysql = require('mysql2');

const db = mysql.createConnection({
    host : 'localhost',
    user : 'root', 
    password : 'root',
    database : 'db_siswa'
});

db.connect ((err)=>{
    if (err) throw err;
    console.log('Koneksi ke Database Berhasil !!!');
});

module.exports = db;

