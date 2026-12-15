import { useState } from "react";
// import './App.css'

function App() {
  const [data, setData] = useState("");
  useEffect(() => {
    const fetchData = async () => {
      try {
        const resData = await axios.get("http://localhost:3000/test");
        console.log("resData:", resData.data);
        setData(resData.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, []);
  return <></>;
}

export default App;
