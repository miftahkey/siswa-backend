const db = require('../db');

// CREATE - Tambah Siswa
exports.createData = (req, res) => {
    const {nama_siswa, alamat_siswa, tgl_lahir, jurusan_siswa} = req.body;
    db.query(
        'INSERT INTO data_siswa (nama_siswa, alamat_siswa, tgl_lahir, jurusan_siswa) VALUES (?, ?, ?, ?)',
        [nama_siswa, alamat_siswa, tgl_lahir, jurusan_siswa],
        (err, result) => {
            if (err) return res.status(400).json({error : err.message});
            res.json({ message:'Data Siswa berhasil ditambahkan', id:result.insertId});
        }
    );
    console.log("DATA:", nama_siswa, alamat_siswa, tgl_lahir, jurusan_siswa);
};

// READ - Semua Siswa
exports.getAllData = (req, res) => {
    db.query(
        'SELECT * FROM data_siswa', (err,result) => {
            if(err) return res.status(400).json({error:err.message});
            res.json(result);
        });
};

// READ - Siswa by ID
exports.getDataById = (req, res) => {
    const {kode_siswa} = req.params;
    db.query(
        'SELECT * FROM data_siswa WHERE kode_siswa = ?', 
        [kode_siswa], (err, result) => {
            if(err) return res.status(400).json({error : err.message});
            if(result.length === 0) return res.status(400).json({message:'Data Siswa tidak ditemukan'});
            res.json(result[0]);
        });
};

// UPDATE - Data Siswa by ID
exports.updateData = (req, res) => {
    const {kode_siswa} = req.params;
    const {nama_siswa, alamat_siswa, tgl_lahir, jurusan_siswa} = req.body;
    db.query(
        'UPDATE data_siswa SET nama_siswa=?, alamat_siswa=?, tgl_lahir=?, jurusan_siswa=? WHERE kode_siswa=?',
        [nama_siswa, alamat_siswa, tgl_lahir, jurusan_siswa, kode_siswa],
        (err, result)=>{
            if(err) return res.status(400).json({error: err.message});
            res.json({messange: 'Data berhasil di update'});
        });
};

// DELETE - Data by ID
exports.deleteData = (req, res) => {
    const { kode_siswa } = req.params;
    db.query(
        'DELETE FROM data_siswa WHERE kode_siswa=?', [kode_siswa],
        (err, result) => {
            if (err) return res.status(400).json({ error: err.message });
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: 'Data Siswa tidak ditemukan' });
            }
            res.json({ message: 'Data berhasil di hapus' });
        });
};