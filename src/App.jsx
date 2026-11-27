import StatBar from "./components/StatBar.jsx";
import './App.css'

export default function App(){
  return <StatBar name={"Kagero"} current={2000} max={3000} type={"mana"}/>;
}
