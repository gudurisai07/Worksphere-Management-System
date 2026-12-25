import { API_BASE_URL } from '../api/axiosConfig'

/**
 * Converts any error thrown by Axios into a short, human-readable sentence.
 * `context` is a phrase like "load employees" used in generic messages.
 */
export function getErrorMessage(error, context = 'complete the request') {
  if (error?.isNotFound) return 'Employee not found.'

  // The server answered with an error status (400, 404, 409, 500 ...)
  if (error?.response) {
    const { status, data } = error.response
    const serverMsg = data && typeof data === 'object' ? data.message : undefined
    if (status === 404) return serverMsg || 'Not found (404). The employee does not exist.'
    if (status === 409) return serverMsg || 'Conflict (409). That email already exists.'
    if (status === 400) return serverMsg || 'The server rejected the data (400). Please check the form.'
    if (status === 502 || status === 503 || (status === 500 && !serverMsg && typeof data !== 'object')) {
      return 'Backend server is offline or unreachable on port 7777. Start the Spring Boot backend and try again.'
    }
    if (status >= 500)
      return serverMsg || `Server error (${status}). Check the Spring Boot console and database connection.`
    return serverMsg || `Request failed with status ${status}.`
  }

  // The request never got an answer
  if (error?.code === 'ECONNABORTED')
    return `The server took too long to respond. Could not ${context}.`
  if (error?.request || error?.code === 'ERR_NETWORK')
    return `Cannot reach the backend server${API_BASE_URL ? ` at ${API_BASE_URL}` : ' on port 7777'}. Please start the Spring Boot backend.`

  return `Could not ${context}. ${error?.message || ''}`.trim()
}

export function isNotFound(error) {
  return Boolean(error?.isNotFound) || error?.response?.status === 404
}
