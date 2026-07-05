import jwt from 'jsonwebtoken'

export interface UserData {
    _id: string
    email: string
    name: string
}

function getJwtSecret(): string {
    const secret = process.env.JWT_SECRET

    if (!secret) {
        throw new Error('JWT_SECRET environment variable is required')
    }

    return secret
}

export async function generateToken(user: UserData): Promise<string> {
    return jwt.sign(
        {
            _id: user._id,
            email: user.email,
            name: user.name
        },
        getJwtSecret(),
        { expiresIn: '24h' }
    )
}

export async function verifyToken(token: string): Promise<UserData | null> {
    try {
        return jwt.verify(token, getJwtSecret()) as UserData
    } catch {
        return null
    }
}
