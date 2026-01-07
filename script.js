const jokeEl = document.getElementById('joke');
const errorEl = document.getElementById('error');
const getBtn = document.getElementById('getJoke');
const shareBtn = document.getElementById('shareJoke');

async function fetchJoke(){
  errorEl.textContent = '';
  getBtn.disabled = true;
  getBtn.textContent = 'Loading...';
  shareBtn.disabled = true;
  try{
    const res = await fetch('https://v2.jokeapi.dev/joke/Any?type=single');
    if(!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    const joke = data.joke ?? 'No joke found.';
    jokeEl.textContent = joke;
    shareBtn.disabled = false;
  }catch(err){
    errorEl.textContent = 'Failed to fetch a joke. Try again.';
    jokeEl.textContent = '';
    console.error(err);
  }finally{
    getBtn.disabled = false;
    getBtn.textContent = 'Get Joke';
  }
}

getBtn.addEventListener('click', fetchJoke);
shareBtn.addEventListener('click', async () => {
  try{
    await navigator.clipboard.writeText(jokeEl.textContent);
    shareBtn.textContent = 'Copied!';
    setTimeout(()=> shareBtn.textContent = 'Copy', 2000);
  }catch(err){
    alert('Copy failed');
  }
});

// fetch one on load
fetchJoke();
