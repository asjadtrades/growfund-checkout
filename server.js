const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(__dirname));

app.post('/api/checkout', (req, res) => {
    const { email, txid } = req.body;
    if (!email || !txid) return res.json({ success: false, message: "Please fill details!" });
    const randomTradingID = Math.floor(100000 + Math.random() * 900000);
    const randomPassword = "gf" + Math.random().toString(36).slice(-6);
    return res.json({ success: true, message: "Order logged!", id: randomTradingID, pass: randomPassword });
});

app.get('/', (req, res) => { res.sendFile(path.join(__dirname, 'index.html')); });

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running`));
