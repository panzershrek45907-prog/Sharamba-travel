async function hashPassword(password) {
  const data = new TextEncoder().encode(password + 'sharamba_salt_2026');
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function jsonResponse(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...headers }
  });
}

function getUserIdFromCookie(request) {
  const cookie = request.headers.get('Cookie') || '';
  const match = cookie.match(/sharamba_uid=(\d+)/);
  return match ? Number(match[1]) : null;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 1. Регистрация пользователя (/api/register)
    if (url.pathname === '/api/register' && request.method === 'POST') {
      try {
        const { name, email, password, consent } = await request.json();
        if (!name || name.trim().length < 2 || !email || !email.includes('@') || !password || password.length < 6 || !consent) {
          return jsonResponse({ error: 'Проверьте корректность полей и согласие на обработку данных.' }, 400);
        }
        const cleanEmail = email.trim().toLowerCase();
        const existing = await env.DB.prepare('SELECT id FROM users WHERE email = ?').bind(cleanEmail).first();
        if (existing) {
          return jsonResponse({ error: 'Пользователь с таким Email уже зарегистрирован.' }, 409);
        }

        const passHash = await hashPassword(password);
        const consentDate = new Date().toISOString().split('T')[0];
        const res = await env.DB.prepare(
          'INSERT INTO users (name, email, password_hash, consent_date) VALUES (?, ?, ?, ?)'
        ).bind(name.trim(), cleanEmail, passHash, consentDate).run();

        const userId = res.meta.last_row_id;
        return jsonResponse(
          { ok: true, message: 'Регистрация успешна' },
          201,
          { 'Set-Cookie': `sharamba_uid=${userId}; Path=/; HttpOnly; SameSite=Lax; Secure; Max-Age=86400` }
        );
      } catch (err) {
        return jsonResponse({ error: 'Ошибка сервера при регистрации' }, 500);
      }
    }

    // 2. Вход в личный кабинет (/api/login)
    if (url.pathname === '/api/login' && request.method === 'POST') {
      try {
        const { email, password } = await request.json();
        if (!email || !password) {
          return jsonResponse({ error: 'Введите Email и пароль.' }, 400);
        }
        const passHash = await hashPassword(password);
        const user = await env.DB.prepare(
          'SELECT id, name, email FROM users WHERE email = ? AND password_hash = ?'
        ).bind(email.trim().toLowerCase(), passHash).first();

        if (!user) {
          return jsonResponse({ error: 'Неверный Email или пароль.' }, 401);
        }

        return jsonResponse(
          { ok: true, user },
          200,
          { 'Set-Cookie': `sharamba_uid=${user.id}; Path=/; HttpOnly; SameSite=Lax; Secure; Max-Age=86400` }
        );
      } catch (err) {
        return jsonResponse({ error: 'Ошибка сервера при входе' }, 500);
      }
    }

    // 3. Создание заявки на бронирование (/api/bookings)
    if (url.pathname === '/api/bookings' && request.method === 'POST') {
      try {
        const { tour, date, guests, phone, consent } = await request.json();
        if (!tour || !date || !phone || phone.length < 10 || !consent) {
          return jsonResponse({ error: 'Заполните все обязательные поля и подтвердите согласие.' }, 400);
        }
        const userId = getUserIdFromCookie(request);
        await env.DB.prepare(
          'INSERT INTO bookings (user_id, tour_name, travel_date, guests, phone) VALUES (?, ?, ?, ?, ?)'
        ).bind(userId, tour, date, Number(guests) || 1, phone.trim()).run();

        return jsonResponse({ ok: true, message: 'Заявка сохранена' }, 201);
      } catch (err) {
        return jsonResponse({ error: 'Ошибка сохранения заявки' }, 500);
      }
    }

    // 4. Данные личного кабинета (/api/me)
    if (url.pathname === '/api/me' && request.method === 'GET') {
      const userId = getUserIdFromCookie(request);
      if (!userId) return jsonResponse({ error: 'Не авторизован' }, 401);

      const user = await env.DB.prepare('SELECT id, name, email, consent_date FROM users WHERE id = ?').bind(userId).first();
      if (!user) return jsonResponse({ error: 'Пользователь не найден' }, 404);

      const { results: bookings } = await env.DB.prepare(
        'SELECT tour_name, travel_date, guests, phone, status FROM bookings WHERE user_id = ? ORDER BY id DESC'
      ).bind(userId).all();

      return jsonResponse({ user, bookings });
    }

    // 5. Выход (/api/logout)
    if (url.pathname === '/api/logout' && request.method === 'POST') {
      return jsonResponse(
        { ok: true },
        200,
        { 'Set-Cookie': 'sharamba_uid=; Path=/; HttpOnly; Max-Age=0' }
      );
    }

    // 6. Отзыв согласия и удаление аккаунта по Закону РК (/api/revoke)
    if (url.pathname === '/api/revoke' && request.method === 'POST') {
      const userId = getUserIdFromCookie(request);
      if (!userId) return jsonResponse({ error: 'Не авторизован' }, 401);

      await env.DB.prepare('DELETE FROM bookings WHERE user_id = ?').bind(userId).run();
      await env.DB.prepare('DELETE FROM users WHERE id = ?').bind(userId).run();

      return jsonResponse(
        { ok: true },
        200,
        { 'Set-Cookie': 'sharamba_uid=; Path=/; HttpOnly; Max-Age=0' }
      );
    }

    // Все остальные запросы отдают статические файлы сайта (HTML, CSS, JS)
    return env.ASSETS.fetch(request);
  }
};
