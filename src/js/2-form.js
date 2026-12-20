const STORAGE_KEY = 'feedback-form-state';

// 1. Об'єкт стану форми
const formState = {
  email: '',
  message: '',
};

const form = document.querySelector('.feedback-form');

// 3. Заповнення форми при завантаженні сторінки
const savedData = localStorage.getItem(STORAGE_KEY);

if (savedData) {
  try {
    const parsedData = JSON.parse(savedData);
    formState.email = parsedData.email ?? '';
    formState.message = parsedData.message ?? '';
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
}

form.elements.email.value = formState.email;
form.elements.message.value = formState.message;

// 2. Збереження даних під час введення (делегування)
form.addEventListener('input', event => {
  const { name, value } = event.target;

  if (!(name in formState)) return;

  formState[name] = value.trim();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(formState));
});

// 4. Відправлення форми
form.addEventListener('submit', event => {
  event.preventDefault();

  if (!formState.email || !formState.message) {
    alert('Fill please all fields');
    return;
  }

  console.log(formState);

  localStorage.removeItem(STORAGE_KEY);
  formState.email = '';
  formState.message = '';
  form.reset();
});