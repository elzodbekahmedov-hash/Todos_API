import { elEntryLoader } from './html.js';
import { loader } from './loader.js';
import { ui } from './ui.js';

let state = null;
let loadingCount = 0

function stateChanger(value) {
  state = value;
  ui(state);
}

loader(true);
let intvl = setInterval(() => {
  entryLoader()
  console.log("loading;foizi")
},10);

fetch('https://json-api.uz/api/project/muhammaddiyor-afandim/todos')
  .then(res => res.json())
  .then(res => {
    console.log(res);
    stateChanger(res.data);
  })
  .catch(err => {
    console.log('Xatolik bor:', err);
  })
  .finally(() => {
    loader(false);
    clearInterval(intvl)
  });


  // function entryLoader(){
  //   if(loadingCount >= 90) {
  //     clearInterval(intvl)
  //   }
  //   loadingCount  = loadingCount + 10
  //   console.log(loadingCount)
  //   elEntryLoader.innerText = loadingCount
  //   elEntryLoader.setAttribute("style" , `--value:${loadingCount};`)
  // }
  function entryLoader(){
  if(loadingCount >= 100) {
    clearInterval(intvl)
    return
  }

  loadingCount = loadingCount + 1   
  elEntryLoader.innerText = loadingCount + "%"
  elEntryLoader.style.setProperty("--value", loadingCount)
}
