import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// src/App.jsx

const App = () => {


  //team: An empty array that will hold the fighters you've added to your team
  //setTeam: function to update the team
  const [team, setTeam] = useState([]);

  const [money, setMoney] = useState(100);

  //handler function, when you click add it updates team by creating a new 
  //array with all existing team members plus the new fighter
  const handleAddFighter = (fighter) => {
    console.log('added ', fighter)
    setTeam([...team, fighter])

    //filter builds a new list and then you save it
    //eachFighter temp container that holds one fighter at a time as you filter through the list
    //loop through zombieFighters, each time put the current fighter into eachFighter to check on them

    const updatedFighters = zombieFighters.filter((eachFighter) => 
      {
        //keep fighter if id is not the same as the clicked fighters id
        //filter always removes just one clicked, only one with matching id
        return eachFighter.id !== fighter.id;
      })
        setZombieFighters(updatedFighters);

          
      setMoney(money - fighter.price);
      if (fighter.price > money) {
        console.log('Not enough Money');
        console.log(team.length)
      }
    }

    //remove button to each character on team, when clicked calls handler to remove character from the team 
    const handleRemoveFighter = (fighter) => {
      const updatedTeam = team.filter((eachFighter) => {
        //keep everyone's id that is not the one i clicked
        return eachFighter.id !== fighter.id && zombieFighters.push(fighter)
    })

      setTeam(updatedTeam)
  }


    let totalStrength = 0;

    team.forEach((fighter) => {
      totalStrength = totalStrength + fighter.strength;
    })
    console.log(totalStrength)

    let totalAgility = 0;
    team.forEach((fighter) => {
      totalAgility = totalAgility + fighter.agility
    })

    console.log(totalAgility);

  //store an array of fighter objects
  const [zombieFighters, setZombieFighters] = useState([
      
  {
    id: 1,
    name: 'Survivor',
    price: 120,
    strength: 6,
    agility: 4,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/0c2d6b.png',
  },
  {
    id: 2,
    name: 'Scavenger',
    price: 10,
    strength: 5,
    agility: 5,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/033a16.png',
  },
  {
    id: 3,
    name: 'Shadow',
    price: 18,
    strength: 7,
    agility: 8,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/262c36.png',
  },
  {
    id: 4,
    name: 'Tracker',
    price: 14,
    strength: 7,
    agility: 6,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/3c1e70.png',
  },
  {
    id: 5,
    name: 'Sharpshooter',
    price: 20,
    strength: 6,
    agility: 8,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/4b2900.png',
  },
  {
    id: 6,
    name: 'Medic',
    price: 15,
    strength: 5,
    agility: 7,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5a1e02.png',
  },
  {
    id: 7,
    name: 'Engineer',
    price: 16,
    strength: 6,
    agility: 5,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5e103e.png',
  },
  {
    id: 8,
    name: 'Brawler',
    price: 11,
    strength: 8,
    agility: 3,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/67060c.png',
  },
  {
    id: 9,
    name: 'Infiltrator',
    price: 17,
    strength: 5,
    agility: 9,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/ac3220.png',
  },
  {
    id: 10,
    name: 'Leader',
    price: 22,
    strength: 7,
    agility: 6,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/e41f26.png',
  },
]
  )

  return (
    <>
    {team.length === 0 && <h3>Pick some team members!</h3>}
    <div>

    <h2>Your current team</h2>
    <p>Total Strength: {totalStrength}</p>
    <p>Total Agility: {totalAgility}</p>

    <ul>
      {team.map((fighter) => (
        <li key={fighter.id}>{fighter.name}
        <img src={fighter.img} alt={fighter.name} />
        <p>Price: {fighter.price}</p>
        <p>Strength: {fighter.strength}</p>
        <p>Agility: {fighter.agility}</p>
        <button onClick={() => handleRemoveFighter(fighter)}>Remove Fighter</button>
        </li>
      ))}
      </ul>
    
    <h2>All Zombies</h2>
    <ul>
    {zombieFighters.map((zombie) => (
        <li key={zombie.id}>
        <img src={zombie.img} alt={zombie.name} />
        <h3>{zombie.name}</h3>
        <p>Price: {zombie.price}</p>
        <p>Strength: {zombie.strength}</p>
        <p>Agility: {zombie.agility}</p>
        <p>Money: ${money}</p>
        <button onClick={() => handleAddFighter(zombie)}>Add</button>
      </li>
 
    ))}
     </ul>

</div>


</>
  )}

export default App
