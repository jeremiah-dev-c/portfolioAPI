export const getErrorMessage = async (response) => {
    if (response.status === 401) {
        return '401: je bent niet ingelogd. Log eerst in.'
    }
    if (response.status === 403) {
        return '403: je bent wel ingelogd, maar alleen een Editor of Admin mag dit.'
    }
    if (response.status === 404) {
        return '404: dit item bestaat niet (meer).'
    }
    if (response.status === 400) {
        const body = await response.json().catch(() => null)
        if (body && body.errors) {
            return Object.values(body.errors).flat().join(' ')
        }
        return '400: de ingevulde gegevens zijn niet goed.'
    }
    return `Er ging iets mis (status ${response.status}).`
}