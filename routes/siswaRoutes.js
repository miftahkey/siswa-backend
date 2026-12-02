const express = require('express');
const router = express.Router();
const siswaController = require('../controllers/siswaController');

router.post('/', siswaController.createData); // Create
router.get('/', siswaController.getAllData); // Read all
router.get('/:kode_siswa', siswaController.getDataById); // Read by ID
router.put('/:kode_siswa', siswaController.updateData); // update
router.delete('/:kode_siswa', siswaController.deleteData); // Delete

module.exports = router;