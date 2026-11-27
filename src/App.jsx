import './App.css'
import StatBars from "./components/StatBars.jsx";



export default function App() {
  return <StatBars stats={[
    {
      name: "Bonjour",
      current: "250",
      max: "300",
      type: "hp"
    },
    {
      name: "aurevoir",
      current: "1000",
      max: "1300",
      type: "stamina"
    },
    {
      name: "Non Bonjour",
      current: "500",
      max: "800",
      type: "mana"
    },
    {
      name: "a jamais",
      current: "1000000",
      max: "3000000",
      type: "xp"
    }

  ]}/>
}