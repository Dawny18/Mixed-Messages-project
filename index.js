function generateRandomNumber(num) {
    // Gets # from 0 -> num - 1
    return Math.floor(Math.random() * num)
  }

  const jackpotReward = {
    icon : ['diamond', 'gold bar', 'stack of cash', 'luxury car'],
    amount : ['100', '500', '1000', '5000', '10000'],
    message : ['Congrats!', 'You are on fire!', 'Jackpot winner!', 'Unbelievable!']
  }
    // Store the 'reward' in an array
    let personalReward = []

    // Iterate over the object
    for(let prop in jackpotReward) {
      let optionIdx = generateRandomNumber(jackpotReward[prop].length)
      personalReward.push(jackpotReward[prop][optionIdx])
    }

    // use the object's properties to customize the message being added to personalReward  
    function formatReward(reward) {
      const formatted = `Games are up! You have won a ${reward[0]} worth $${reward[1]}! ${reward[2]}`
      console.log(formatted)
    }

    formatReward(personalReward);

