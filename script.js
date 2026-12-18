(() => {
  'use strict';

  const STORAGE_KEY = 'quiet-route-member-profile';

  const readProfile = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      console.warn('Не удалось прочитать профиль из локального хранилища.', error);
      return null;
    }
  };

  const writeProfile = (profile) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
      return true;
    } catch (error) {
      console.error('Не удалось сохранить профиль.', error);
      return false;
    }
  };

  const formatDate = (value) => {
    if (!value) return 'Не указана';
    const date = new Date(`${value}T00:00:00`);
    if (Number.isNaN(date.getTime())) return 'Не указана';
    return new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
  };

  const joinForm = document.querySelector('#join-form');
  if (joinForm) {
    const about = joinForm.querySelector('#about');
    const aboutCount = document.querySelector('#about-count');
    const feedback = document.querySelector('#form-feedback');

    if (about && aboutCount) {
      const updateCount = () => { aboutCount.textContent = String(about.value.length); };
      about.addEventListener('input', updateCount);
      joinForm.addEventListener('reset', () => window.setTimeout(updateCount, 0));
    }

    joinForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!joinForm.reportValidity()) return;

      const formData = new FormData(joinForm);
      const profile = {
        fullName: String(formData.get('fullName') || '').trim(),
        nickname: String(formData.get('nickname') || '').trim(),
        email: String(formData.get('email') || '').trim(),
        age: String(formData.get('age') || ''),
        birthdate: String(formData.get('birthdate') || ''),
        district: String(formData.get('district') || ''),
        pace: String(formData.get('pace') || ''),
        interests: formData.getAll('interests').map(String),
        about: String(formData.get('about') || '').trim(),
        consent: formData.get('consent') === 'on'
      };

      if (!writeProfile(profile)) {
        feedback.textContent = 'Не удалось сохранить анкету. Проверь настройки хранилища браузера.';
        feedback.classList.add('form-feedback--error');
        return;
      }

      feedback.textContent = 'Анкета сохранена. Открываем твой профиль…';
      feedback.classList.remove('form-feedback--error');
      window.setTimeout(() => { window.location.href = 'profile.html'; }, 650);
    });
  }

  const profileRoot = document.querySelector('.profile-card');
  if (profileRoot) {
    const profile = readProfile();
    const values = profile || {};
    const display = (key, fallback) => {
      const node = profileRoot.querySelector(`[data-profile="${key}"]`);
      if (node) node.textContent = values[key] || fallback;
    };

    display('fullName', 'Пока без имени');
    display('nickname', 'Позывной не указан');
    display('email', 'Не указана');
    display('age', 'Не указан');
    display('birthdate', 'Не указана');
    display('district', 'Не выбрана');
    display('pace', 'Не выбран');
    display('about', 'Расскажи о себе в анкете — здесь появится твоя история.');

    const dateNode = profileRoot.querySelector('[data-profile="birthdate"]');
    if (dateNode && values.birthdate) dateNode.textContent = formatDate(values.birthdate);
    const interestsNode = profileRoot.querySelector('[data-profile="interests"]');
    if (interestsNode) interestsNode.textContent = values.interests && values.interests.length ? values.interests.join(' · ') : 'Пока не выбраны';
    const consentNode = profileRoot.querySelector('[data-profile="consent"]');
    if (consentNode) consentNode.textContent = values.consent ? 'Подтверждено' : 'Не подтверждено';
  }

  const passwordForm = document.querySelector('#password-form');
  if (passwordForm) {
    const feedback = document.querySelector('#password-feedback');
    passwordForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!passwordForm.reportValidity()) return;

      const current = passwordForm.elements.currentPassword.value;
      const next = passwordForm.elements.newPassword.value;
      const repeat = passwordForm.elements.repeatPassword.value;

      if (next.length < 8) {
        feedback.textContent = 'Новый пароль должен содержать минимум 8 символов.';
        feedback.classList.add('form-feedback--error');
        return;
      }
      if (next !== repeat) {
        feedback.textContent = 'Новые пароли не совпадают. Проверь оба поля.';
        feedback.classList.add('form-feedback--error');
        passwordForm.elements.repeatPassword.focus();
        return;
      }
      if (current === next) {
        feedback.textContent = 'Новый пароль должен отличаться от текущего.';
        feedback.classList.add('form-feedback--error');
        return;
      }

      feedback.textContent = 'Поля проверены. В демонстрационной версии изменение пароля не отправляется на сервер.';
      feedback.classList.remove('form-feedback--error');
      passwordForm.reset();
    });
  }
})();
