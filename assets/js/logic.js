// TODO: Create logic to toggle the light/dark mode styles for the page and circle. The mode should be saved to local storage.
const toggleEl = document.querySelector('#toggle');

function applyMode(mode) {
  if (mode === 'light') {
    document.body.style.backgroundColor = 'white';
    document.body.style.color = 'black';
  } else {
    document.body.style.backgroundColor = '#1e1e1e';
    document.body.style.color = '#f5f5f5';
  }
};

function readMode() {
  return localStorage.getItem('mode') || 'light';
};

function saveMode(mode) {
  localStorage.setItem('mode', mode);
};

function handleMode() {
  const currentMode = readMode();
  const nextMode = currentMode === 'light' ? 'dark' : 'light';

  applyMode(nextMode);
  saveMode(nextMode);
};

applyMode(readMode());

document.addEventListener('DOMContentLoaded', () => {
  const toggleEl = document.querySelector('#toggle');
  toggleEl.addEventListener('click', handleMode);
});

// TODO: Create a function called `readLocalStorage` that reads from local storage and returns the data. If no data exists, return an empty array.
function readLocalStorage() {
  const stringData = localStorage.getItem('blogs');
  const data = JSON.parse(stringData);

  return data || [];
};


// TODO: Create a function called `storeLocalStorage` that takes a given object and saves the new data to the existing blog data in local storage.
function storeLocalStorage(data) {
  const allBlogs = readLocalStorage();

  allBlogs.push(data);

  const stringData = JSON.stringify(allBlogs);

  localStorage.setItem("blogs", stringData);
}


// ! Use the following function whenever you need to redirect to a different page

let redirectURL = '';

const redirectPage = function (url) {
  redirectURL = url;
  location.assign(url);
};

