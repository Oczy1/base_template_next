export default function response(f: string, status: 200 | 304 | 400 | 401 | 403 | 404 | 500, message?: string, data?: any) {
    console.log(`[${status}] Function: ${f}; Message: ${message}`)
    switch (status) {
        case 200: {
            return {
                status,
                data
            }
        }
        case 304: {
            return {
                status,
                message,
                data
            }
        }
        case 400: {
            return {
                status,
                message,
            }
        }
        case 401: {
            return {
                status,
                message: 'Unauthorized. ' + message,
            }
        }
        case 403: {
            return {
                status,
                message,
            }
        }
        case 404: {
            return {
                status,
                message,
            }
        }
        case 500: {
            return {
                status,
                message: 'Internal Server Error. ' + message,
            }
        }
        default: {
            return {
                status,
                message: 'Any Status Code. ' + message,
            }
        }
    }
}