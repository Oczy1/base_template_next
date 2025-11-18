import { prisma } from '../prisma/config'
import { v4 as uuid } from 'uuid'


export const getUserByEmail = async (email: string) => {
    const user = await prisma.user.findUnique({
        where: { email },
    })

    return user
}

export const updateUser = async (id, data) => {
    const user = await prisma.user.update({
        where: { id },
        data,
    })
    return user
}

export const getUser = async (id: number) => {
    const user = await prisma.user.findUnique({
        where: { id },
    });
    return user
}

export const createNewUser = async (email: string) => {
    const user = await prisma.user.create({
        data: {
            email,
            role: 'USER',
            createdAt: new Date()
        }
    })
    return user
}