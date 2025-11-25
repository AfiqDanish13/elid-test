import { useEffect, useState } from "react";
import { API } from "./api";

export default function App(){
  const [devices, setDevices] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [name, setName] = useState("");
  const [ip, setIp] = useState("");
  const [type, setType] = useState("access_controller");

  const fetchDevices = async ()=>{
    const res = await fetch("http://localhost:5000/devices");
    const data = await res.json();
    setDevices(data);
  }

  const fetchTransactions = async ()=>{
    const res = await fetch("http://localhost:5000/transactions");
    const data = await res.json();
    setTransactions(data);
  }

  const addDevice = async ()=>{
    await fetch("http://localhost:5000/devices", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({name, device_type: type, ip_address: ip})
    });
    setName("");
    setIp("");
    fetchDevices();
  }

  const toggleDevice=async(id)=>{
    await fetch(`${API}/devices/${id}/toggle`,{method:"POST"});
    fetchDevices();
  };


  return <div style={{padding:"20px"}}>
    <h1>Mini Device Management</h1>
    <div>
      <input placeholder="Device Name" value={name} onChange={e=>setName(e.target.value)} />
      <input placeholder="IP" value={ip} onChange={e=>setIp(e.target.value)} />
      <select value={type} onChange={e=>setType(e.target.value)}>
        <option value="access_controller">Access Controller</option>
        <option value="face_reader">Face Recognition Reader</option>
        <option value="anpr">ANPR</option>
      </select>
      <button onClick={addDevice}>Add Device</button>
    </div>
    <h2>Devices</h2>
    {devices.map(d=><div key={d.id}>
      {d.name} ({d.device_type}) - {d.status}
      <button onClick={()=>toggleDevice(d.id)}>
        {d.status==="inactive"?"Activate":"Deactivate"}
      </button>
    </div>)}
    <h2>Transactions</h2>
    {transactions.map(t=><div key={t.transaction_id}>
      {t.timestamp} | Device: {t.device_id} | {t.username} | {t.event_type}
    </div>)}
  </div>
}