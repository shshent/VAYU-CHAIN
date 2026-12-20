require('dotenv').config();
const express = require('express');
const { ethers } = require('ethers');
const app = express();
app.use(express.static('public'));
app.use(express.json());
const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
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
app.listen(3000, () => console.log("Server on 3000"));