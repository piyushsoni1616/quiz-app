const userAnswers = JSON.parse(localStorage.getItem('userAnswers')) || [] ;
//leaderboard
const leaderboard = document.getElementById('.top-score');
// data check 
if (userAnswers.length === 0) {
    alert("No data found");
    return;
} else{
    userAnswers.sort((a,b) => b.score - a.score - a.score);

    
}