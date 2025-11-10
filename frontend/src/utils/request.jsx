//кастомный хелпер для запросов на сервер
export async function request(url, method = 'GET', data) {
    const res = await fetch(`/api${url}`, {
        headers: { 'Content-Type': 'application/json' },
        method,
        body: data ? JSON.stringify(data) : undefined,
    });

    let result = null;
    try {
        result = await res.json();
    } catch {}

    if (!res.ok) {
        throw new Error(result?.message || `Ошибка ${res.status}`);
    }

    return result;
}
