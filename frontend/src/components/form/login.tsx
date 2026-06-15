"use client";

import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useMutation } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";

const formSchema = z.object({
    email: z.email().min(3),
    password: z.string().min(6),
});

type LoginUserType = {
    email: string;
    password: string;
};

export function LoginForm() {
    const navigate = useNavigate()

    const createUser = useMutation({
        mutationFn: async (user: LoginUserType) => {
            const response = await fetch("http://localhost:8080/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-guard-key": window.crypto.randomUUID()
                },
                body: JSON.stringify(user),
            });

            if (!response.ok) {
                switch (response.status) {
                    case 500:
                        toast("User already exists;");
                        break;
                    default:
                        toast("Unknown Error while operation");
                        break;
                }

                return;
            }

            toast("User created sucessfully!", {
                richColors: true,
            });

            // Navigate to Dashboard or Login
            navigate({ to: '/' })
        },
    });

    const form = useForm({
        defaultValues: {
            email: "",
            password: "",
        },
        validators: {
            onSubmit: formSchema,
        },
        onSubmit: async ({ value }) => {
            console.log("ABC")
            createUser.mutate(value);
        },
    });

    return (
        <Card className="w-full sm:max-w-md border-none shadow-md">
            <CardHeader className="flex flex-col items-center">
                <CardTitle>Login</CardTitle>
                <CardDescription>Enter the Credentials</CardDescription>
            </CardHeader>
            <CardContent>
                <form
                    id="login-form"
                    onSubmit={(e) => {
                        e.preventDefault();
                        form.handleSubmit();
                    }}
                >
                    <FieldGroup>
                        <form.Field
                            name="email"
                            children={(field) => {
                                const isInvalid =
                                    field.state.meta.isTouched && !field.state.meta.isValid;
                                return (
                                    <Field data-invalid={isInvalid}>
                                        <FieldLabel htmlFor={field.name}>Email address</FieldLabel>
                                        <Input
                                            id={field.name}
                                            name={field.name}
                                            value={field.state.value}
                                            onBlur={field.handleBlur}
                                            onChange={(e) => field.handleChange(e.target.value)}
                                            placeholder="Johny.Duo@email.com"
                                            aria-invalid={isInvalid}
                                        />
                                        {isInvalid && (
                                            <FieldError errors={field.state.meta.errors} />
                                        )}
                                    </Field>
                                );
                            }}
                        />
                        <form.Field
                            name="password"
                            children={(field) => {
                                const isInvalid =
                                    field.state.meta.isTouched && !field.state.meta.isValid;
                                return (
                                    <Field data-invalid={isInvalid}>
                                        <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                                        <Input
                                            id={field.name}
                                            name={field.name}
                                            value={field.state.value}
                                            onBlur={field.handleBlur}
                                            type="password"
                                            onChange={(e) => field.handleChange(e.target.value)}
                                            placeholder="**********"
                                            aria-invalid={isInvalid}
                                        />
                                        {isInvalid && (
                                            <FieldError errors={field.state.meta.errors} />
                                        )}
                                    </Field>
                                );
                            }}
                        />
                    </FieldGroup>
                </form>
            </CardContent>
            <CardFooter className="flex flex-col items-center">
                <Field>
                    <Button type="submit" form="login-form" className="cursor-pointer w-full">
                        Login
                    </Button>
                </Field>
                <div className="mt-4">
                    <Link className="font-normal text-sm" to={'/auth/register'}>
                        Go to <span className="font-bold underline text-blue-500">Register</span>
                    </Link>
                </div>
            </CardFooter>
        </Card>
    );
}
