import crypto from 'crypto-js'

export const encryptedPassword = (text: string) => {
    return crypto.SHA256(text).toString(crypto.enc.Hex);
}

