require('dotenv').config();
const express = require('express');
const { ethers } = require('ethers');
const path = require('path');
const app = express();
app.use(express.static(__dirname));
app.use(express.json());
const provider = new ethers.JsonRpcProvider(process.env.RPC_URL || "https://sepolia.infura.io/v3/9aa3d95b3bc440fa88ea12eaa4456168");
const abi = ["function balanceOf(address) view returns (uint256)", "function totalSupply() view returns (uint256)"];
const c = new ethers.Contract("0x4CA05b3c1a74e37F10D54F66834046Af17F85a62", abi, provider);
app.get('/api/balance/:addr', async (req, res) => {
  const b = await c.balanceOf(req.params.addr);
  res.json({ balance: ethers.formatEther(b) });
});
app.get('/api/total', async (req, res) => {
  const t = await c.totalSupply();
  res.json({ totalSupply: ethers.formatEther(t) });
});
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server on " + PORT));
