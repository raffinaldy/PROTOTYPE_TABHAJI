import bcrypt from "bcrypt";
import { prisma } from "../../lib/prisma";
import type { CreateNasabahInput, UpdateNasabahInput } from "./nasabah.schema";

const BCRYPT_ROUNDS = 10;

export const nasabahService = {
    create: async (data: CreateNasabahInput) => {
        const password = await bcrypt.hash(data.password, BCRYPT_ROUNDS);
        return prisma.nasabah.create({
            data: { ...data, password },
            omit: { password: true },
        });
    },
    findAll: () =>
        prisma.nasabah.findMany({
            orderBy: { createdAt: "desc" },
            omit: { password: true },
        }),
    findById: (id: string) =>
        prisma.nasabah.findUnique({
            where: { id },
            omit: { password: true },
        }),
    update: async (id: string, data: UpdateNasabahInput) => {
        const { password, ...rest } = data;
        const updateData =
            password !== undefined
                ? { ...rest, password: await bcrypt.hash(password, BCRYPT_ROUNDS) }
                : rest;
        return prisma.nasabah.update({
            where: { id },
            data: updateData,
            omit: { password: true },
        });
    },
    remove: (id: string) => prisma.nasabah.delete({ where: { id } }),
};
