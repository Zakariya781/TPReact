import StatBar from "./StatBar.jsx";



const statsDefault = [
    {
        name: "hp",
        current: "250",
        max: "300",
        type: "hp"
    },
    {
        name: "stamina",
        current: "1000",
        max: "1300",
        type: "stamina"
    },
    {
        name: "mana",
        current: "500",
        max: "800",
        type: "mana"
    },
    {
        name: "xp",
        current: "1000000",
        max: "3000000",
        type: "xp"
    }

]
export default function StatBars({stats = statsDefault}){
    return (
    stats.map((stat) => {
        return <StatBar key={stat.name}{...stat} />
    })
    );
}