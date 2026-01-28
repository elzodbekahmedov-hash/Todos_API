import {
  elCardTemplate,
  elTodosContainer,
  elToast,
  elSuccessTemplate
} from './html.js';

import { localTodos } from './add.js';

export function ui(todos) {
  if (!Array.isArray(todos)) return;

  elTodosContainer.innerHTML = '';

  todos.forEach((todo, index) => {
    if (!todo) return;

    const clone = elCardTemplate.content.cloneNode(true);

    const titleEl = clone.querySelector('.js-title');
    const textEl = clone.querySelector('.js-text');
    const statusEl = clone.querySelector('.js-status');

    titleEl.innerText = todo.title || 'No title';
    textEl.innerText = todo.description || todo.text || 'No description';

    const status = todo.status || 'active';
    statusEl.innerText = status;

    //  Status ranglari
    statusEl.classList.remove(
      'bg-green-200','text-green-800',
      'bg-blue-200','text-blue-800',
      'bg-gray-200','text-gray-800',
      'bg-red-200','text-red-800'
    );

    if (status === 'active') {
      statusEl.classList.add('bg-blue-200','text-blue-800');
    }

    if (status === 'completed') {
      statusEl.classList.add('bg-green-200','text-green-800');
    }

    if (status === 'archived') {
      statusEl.classList.add('bg-gray-200','text-gray-800');
    }

    if (status === 'rejected') {
      statusEl.classList.add('bg-red-200','text-red-800');
    }

    //  Edit
    clone.querySelector('.js-edit').addEventListener('click', () => {
      const modal = document.getElementById('my_modal_3');

      modal.querySelector('[name="title"]').value = todo.title;
      modal.querySelector('[name="description"]').value = todo.description || '';
      modal.querySelector('[name="status"]').value = todo.status;

      modal.showModal();

      const editForm = modal.querySelector('#addForm');

      editForm.onsubmit = (e) => {
        e.preventDefault();

        const formData = new FormData(editForm);

        todo.title = formData.get('title').trim();
        todo.description = formData.get('description').trim();
        todo.status = formData.get('status');

        localStorage.setItem('localTodos', JSON.stringify(localTodos));

        ui(localTodos);
        modal.close();
        showSuccess('Tahrirlandi!');
      };
    });

    //  Delete
    clone.querySelector('.js-delete').addEventListener('click', () => {
      localTodos.splice(index, 1);

      localStorage.setItem('localTodos', JSON.stringify(localTodos));

      ui(localTodos);
      showSuccess('O‘chirildi!');
    });

    elTodosContainer.appendChild(clone);
  });
}

//  Toast
function showSuccess(msg) {
  const clone = elSuccessTemplate.content.cloneNode(true);
  clone.querySelector('span').innerText = msg;
  elToast.appendChild(clone);

  setTimeout(() => {
    elToast.firstElementChild?.remove();
  }, 2000);
}

