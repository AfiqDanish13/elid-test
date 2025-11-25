const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

//health 
app.get('/health', (req, res) => { res.json({ status: 'OK' }); });

// create devices 
app.post('/devices', async (req, res) => {
    const { name, device_type, ip_address } = req.body;
    const result = await pool.query(
        "INSERT INTO devices (name, device_type, ip_address, status) VALUES ($1, $2, $3, $4) RETURNING *",
        [name, device_type, ip_address, 'inactive']
    );
    res.json(result.rows[0]);
});


// List devices
app.get("/devices", async (req, res) => {
    const result = await pool.query("SELECT * FROM devices");
    res.json(result.rows.map(d => ({
        ...d,
        statusActive: !!(d.status === "active")
    })));
});


//toggle activate device
app.post("/devices/:id/toggle", async (req, res) => {
    const { id } = req.params;
    const deviceRes = await pool.query("SELECT * FROM devices WHERE id=$1", [id]);
    if (!deviceRes.rows.length) return res.status(404).json({ error: "Device not found" });

    const status = deviceRes.rows[0].status;

    if (status === "inactive") {
        await pool.query("UPDATE devices SET status='active', updated_at=now() WHERE id=$1", [id]);
        startDeviceProcess(id);
        res.json({ status: "activated" });
    } else {
        await pool.query("UPDATE devices SET status='inactive', updated_at=now() WHERE id=$1", [id]);
        stopDeviceProcess(id);
        res.json({ status: "deactivated" });
    }
});

//list transaction 
app.get("/transactions", async (req, res) => {
    const result = await pool.query("SELECT * FROM transactions");
    res.json(result.rows);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

