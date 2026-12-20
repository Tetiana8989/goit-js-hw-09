const STORAGE_KEY = 'feedback-form-state';

// 1. Об'єкт стану форми
const formData = {
  email: '',
  message: '',
};

const form = document.querySelector('.feedback-form');

// 3. Заповнення форми при завантаженні сторінки
const savedData = localStorage.getItem(STORAGE_KEY);

if (savedData) {
  try {
    const parsedData = JSON.parse(savedData);
    formData.email = parsedData.email ?? '';
    formData.message = parsedData.message ?? '';
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
}

form.elements.email.value = formData.email;
form.elements.message.value = formData.message;

// 2. Збереження даних під час введення (делегування)
form.addEventListener('input', event => {
  const { name, value } = event.target;

  if (!(name in formData)) return;

  formData[name] = value.trim();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
});

// 4. Відправлення форми
form.addEventListener('submit', event => {
  event.preventDefault();

  if (!formData.email || !formData.message) {
    alert('Fill please all fields');
    return;
  }

  console.log(formData);

  localStorage.removeItem(STORAGE_KEY);
  formData.email = '';
  formData.message = '';
  form.reset();
});