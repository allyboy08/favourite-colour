import './App.css';
import { useState, useEffect } from 'react';

function App() {
  const [userData, setUserData] = useState('');
  const [favouriteData, setFavouriteData] = useState('');
  const [popularColour, setPopularColour] = useState('');
  const [whoVoted, setWhoVoted] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('users.txt')
    .then(response => response.text())
    .then(result => setUserData(result))
    .catch(error => setError(`Error loading users data: ${error}`))

    fetch('favourites.txt')
    .then(response => response.text())
    .then(result => setFavouriteData(result))
    .catch(error => setError(`Error loading users data: ${error}`))
  }, [])

  useEffect(() => {
    if (userData && favouriteData) {
      filterData(userData, favouriteData)
  }
  }, [userData, favouriteData])

  const filterData = (userData, favouriteData) => {
    const user = {};
    const favourites = {}

    userData.split('\n').forEach(line => {
      const words = line.trim().split(/\s+/)
      const userID = words.shift();
      const names = words.join(' ')
      user[userID] = names
  })

  favouriteData.split('\n').forEach(line => {
      const colours = line.trim().split(/\s+/)
      const colourID = colours.shift();
      const colour = colours.join(' ')
      if (!favourites[colour]) {
        favourites[colour] = []
      }
      favourites[colour].push(colourID)
    })

    const mostVotedColour = Object.keys(favourites).reduce((a, b) => favourites[a].length > favourites[b].length ? a : b);
    const usersVoted = favourites[mostVotedColour].map(userId => user[userId]).sort();

    setPopularColour(mostVotedColour);
    setWhoVoted(usersVoted)

  }

  return (
    <div>
      <h1>Colour Popularity</h1>
      {error && <p className='error'> {error} </p>}
      {popularColour && (
        <div>
          <h1>popular colour: {popularColour} </h1>
          <h2>users who voted:</h2>
          <ul> 
            {whoVoted.map((user, index) => (
              <li key={index}>{user}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
