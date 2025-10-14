import { ResponseStatus } from "@utilities/objects";
import type { FastifyRequest, FastifyReply } from "fastify";

export const authenticate = async (request: FastifyRequest, reply: FastifyReply) => {
    try {
        await request.jwtVerify();
    } catch (err) {
        console.log("Error caught in jwtVerification: ", err);
        return reply.status(401).send({
            status: ResponseStatus.FAILED,
            message: "Unauthorized - Invalid token",
            data: {},
        });
    }
};
