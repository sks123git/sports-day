function openingCeremony(callback) {
    console.log("++++ Opening Ceremony Started ++++");
    const scores = { red: 0, blue: 0, green: 0, yellow: 0 };
    console.log("Initial Scores:", scores);
    console.log("Event starting in a second...\n");

    setTimeout(() => {
        callback(scores, longJump); 
    }, 1000);
}

function race100M(scores, nextCallback) {
    console.log("*********100 m race started*******");
    const times = {
        red: parseFloat((Math.random() * 5 + 10).toFixed(2)),
        blue: parseFloat((Math.random() * 5 + 10).toFixed(2)),
        green: parseFloat((Math.random() * 5 + 10).toFixed(2)),
        yellow: parseFloat((Math.random() * 5 + 10).toFixed(2))
    };

    console.log("Race Finish Times (seconds):", times);
    const sortedColors = Object.keys(times).sort((a, b) => times[a] - times[b]);

    scores[sortedColors[0]] += 50;
    scores[sortedColors[1]] += 25;

    console.log(`1st Place: ${sortedColors[0]} (+50 pts)`);
    console.log(`2nd Place: ${sortedColors[1]} (+25 pts)`);
    console.log("Updated Scores:", scores);
    console.log("Moving to Long Jump in 3 seconds...\n");

    setTimeout(() => {
        nextCallback(scores, highJump); 
    }, 3000);
}

function longJump(scores, nextCallback) {
    console.log("=== Long Jump Started ===");
    const colors = ['red', 'blue', 'green', 'yellow'];
    const randomIndex = Math.floor(Math.random() * colors.length);
    const luckyColor = colors[randomIndex];

    scores[luckyColor] += 150;

    console.log(`Long Jump Winner: ${luckyColor} (+150 pts)`);
    console.log("Updated Scores:", scores);
    console.log("Moving to High Jump in 2 seconds...\n");

    setTimeout(() => {
        nextCallback(scores, awardCeremony); 
    }, 2000);
}

function highJump(scores, nextCallback) {
    console.log("=== High Jump Started ===");
    let userInput = prompt("Which color achieved the highest jump? (red, blue, green, yellow)");

    if (userInput && scores.hasOwnProperty(userInput.toLowerCase().trim())) {
        const selectedColor = userInput.toLowerCase().trim();
        scores[selectedColor] += 100;
        console.log(`Correct guess! ${selectedColor} awarded +100 pts.`);
    } else {
        console.log("Event skipped or invalid color entered. No points awarded.");
    }

    console.log("Updated Scores:", scores);
    console.log("Preparing the final Award Ceremony...\n");
    
    nextCallback(scores); 
}

function awardCeremony(scores) {
    console.log("=== AWARD CEREMONY ===");
    console.log("Final Scores Standings:", scores);

    const sortedStandings = Object.keys(scores).sort((a, b) => scores[b] - scores[a]);

    console.log(`WINNER: ${sortedStandings[0].toUpperCase()} with ${scores[sortedStandings[0]]} points!`);
    console.log(`SECOND PLACE: ${sortedStandings[1].toUpperCase()} (${scores[sortedStandings[1]]} pts)`);
    console.log(`THIRD PLACE: ${sortedStandings[2].toUpperCase()} (${scores[sortedStandings[2]]} pts)`);
    console.log("================================");
}

window.onload = function() {
    openingCeremony(race100M);
};