//кастомный хелпер для запросов на сервер

export async function request(url, method = "GET", data) {
    const isFormData = data instanceof FormData;

    const res = await fetch(`/api${url}`, {
        method,
        credentials: "include",
        headers: isFormData
            ? undefined
            : { "Content-Type": "application/json" },
        body: isFormData ? data : data ? JSON.stringify(data) : undefined,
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
