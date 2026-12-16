import { useEffect, useState } from "react";
// import './App.css'
import axios from "axios";
function App() {
  const [data, setData] = useState("");
  useEffect(() => {
    const fetchData = async () => {
      try {
        const resData = await axios.get("http://localhost:5000/test");
        console.log("resData:", resData.data);
        setData(resData.data.message);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, []);
  return <h1>{data}</h1>;
}

export default App;
