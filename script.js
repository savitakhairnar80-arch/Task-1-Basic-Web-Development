function showAlert() {
    alert("🎉 Welcome to your Web Development project, Savita!");
}

function highlightCard(id) {
    const card = document.getElementById(id);
    if(card.style.background === 'rgb(255, 126, 95)') {
        card.style.background = ''; 
    } else {
        card.style.background = '#ff7e5f'; 
    }
}


function openLink() {
    window.open("https://developer.mozilla.org/", "_blank");
}


const toggleBtn = document.getElementById('toggleBtn');
toggleBtn.addEventListener('click', ()=>{
    document.body.classList.toggle('dark');
    document.body.classList.toggle('light');
    toggleBtn.textContent = document.body.classList.contains('dark') ? '☀️ Light Mode' : '🌙 Dark Mode';
});
