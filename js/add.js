import { elAddForm, elToast, elToastTemplate, elSuccessTemplate } from './html.js';
import { ui } from './ui.js';


export let localTodos = JSON.parse(localStorage.getItem('localTodos') || '[]');

ui(localTodos);



//   const newTodo = { title, description, status };
//   try {
//      fetch('https://json-api.uz/api/project/game-over/animals', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify(newTodo),
//     });

//     const data = await res.json();


//     localTodos = [data.todo, ...localTodos];
//     ui(localTodos);

//     elAddForm.reset();
//     document.getElementById('my_modal_3').close();
//     showSuccess('Muvaffaqiyatli qo‘shildi!');

//   } catch (err) {
//     showToast('Xatolik yuz berdi!');
   
//   }
// });

  
function add(newTodo) {
  fetch("https://json-api.uz/api/project/muhammaddiyor-afandim/todos" ,{
    method:"POST",
    headers:{
      "Content-Type":"application/json",
    },
    body:JSON.stringify(newTodo),

})
 .then((res) =>{return res.json();

})
.then((res) =>{
  window.location.href = "/index.html";
})
  .catch(()=>{})
.finally(() =>{});
}
// elAddForm.addEventListener('submit', async (evt) => {
//   evt.preventDefault();
//   const formData = new FormData(elAddForm);
//   const title = formData.get('title').trim();
//   const description = formData.get('description').trim();
//   const status = formData.get('status');

//   if (!title) {
//     showToast('Title kiriting!');
//     return;
//   }
// })
elAddForm.addEventListener("submit", (e) =>{
  e.preventDefault();
  const formData = new FormData(elAddForm);
const result = {};
formData.forEach((value, key) =>{
  result[key] = value;
});

add(result);
});




function showToast(message) {
  const elToastClone = elToastTemplate.content.cloneNode(true);
  const elToastMessage = elToastClone.querySelector('.toast-message');
  elToastMessage.textContent = message;
  elToast.appendChild(elToastClone);  

  setTimeout(() => {
    elToast.removeChild(elToast.firstElementChild);
  }, 3000);
}

function showSuccess(message) {
  const elSuccessClone = elSuccessTemplate.content.cloneNode(true);
  const elSuccessMessage = elSuccessClone.querySelector('.toast-message');
  elSuccessMessage.textContent = message;
  elToast.appendChild(elSuccessClone);
  setTimeout(() => {
    elToast.removeChild(elToast.firstElementChild);
  }, 3000);
}
