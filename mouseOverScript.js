document.getElementById('myButton').addEventListener('mouseover', function() { //Research the mouseover event and replace it within the .addEventListener method
    image = document.createElement('img');
    image.src = 'https://a.espncdn.com/combiner/i?img=/i/teamlogos/nba/500/okc.png'; //change the image to something else 
    document.body.appendChild(image);
});