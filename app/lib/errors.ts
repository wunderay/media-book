import { Prisma as PrismaNamespace } from "../generated/prisma/client";

export type error = {
  name: string;
  code?: string;
  message: string;
};

export default function identifyError(error: unknown) {
  console.error(error);
  if (error instanceof PrismaNamespace.PrismaClientKnownRequestError) {
    const knownError: error = {
      code: error.code,
      message: error.message,
      name: error.name,
    };
    return knownError;
  }
  if (error instanceof PrismaNamespace.PrismaClientUnknownRequestError) {
    const unknownError: error = {
      name: error.name,
      message: error.message,
    };
    return unknownError;
  }
  if (error instanceof PrismaNamespace.PrismaClientValidationError) {
    const validationError: error = {
      name: error.name,
      message: error.message,
    };
    return validationError;
  }
  if (error instanceof PrismaNamespace.PrismaClientInitializationError) {
    const initializationError: error = {
      name: error.name,
      message: error.message,
    };
    return initializationError;
  }
  if (error instanceof PrismaNamespace.PrismaClientRustPanicError) {
    const rustPanicError: error = {
      name: error.name,
      message: error.message,
    };
    return rustPanicError;
  }
  const trulyUnknownError: error = {
    name: "Non Prisma Error",
    message: error?.toString()
      ? error.toString()
      : "An unknown error has occurred. Please reach out to the admin for troubleshooting.",
  };
  return trulyUnknownError;
  //TODO: Handle 404 null
}
