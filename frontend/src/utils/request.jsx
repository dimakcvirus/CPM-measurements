//кастомный хелпер для запросов на сервер
export async function request(url, method = "GET", data) {
    const res = await fetch(`/api${url}`, {
        headers: { "Content-Type": "application/json" },
        method,
        body: data ? JSON.stringify(data) : undefined,
        credentials: "include",
    });

    let result = null;
    try {
        result = await res.json();
    } catch {}

    if (!res.ok) {
        const error = new Error(result?.message || `Ошибка ${res.status}`);
        error.status = res.status;
        throw error;
    }

    return result;
}
