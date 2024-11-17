import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-here'

export interface UserData {
    _id: string
    email: string
    name: string
}

export async function generateToken(user: UserData): Promise<string> {
    return jwt.sign(
        {
            _id: user._id,
            email: user.email,
            name: user.name
        },
        JWT_SECRET,
        { expiresIn: '24h' }
    )
}

export async function verifyToken(token: string): Promise<UserData | null> {
    try {
        return jwt.verify(token, JWT_SECRET) as UserData
    } catch {
        return null
    }
}