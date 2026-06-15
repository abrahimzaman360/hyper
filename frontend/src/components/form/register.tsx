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
  name: z.string().min(3, "Must be greater than 3"),
  email: z.email().min(3),
  password: z.string().min(6),
});

type CreateUserType = {
  name: string;
  email: string;
  password: string;
};

export function RegisterForm() {
  const navigate = useNavigate()

  const createUser = useMutation({
    mutationFn: async (user: CreateUserType) => {
      const response = await fetch("http://localhost:8080/auth/register", {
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

        // Fixed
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
      name: "",
      email: "",
      password: "",
    },
    validators: {
      onSubmit: formSchema,
    },
    onSubmit: async ({ value }) => {
      createUser.mutate(value);
    },
  });

  return (
    <Card className="w-full sm:max-w-md border-none shadow-md">
      <CardHeader className="flex flex-col items-center">
        <CardTitle>Register</CardTitle>
        <CardDescription>Please fill the form...</CardDescription>
      </CardHeader>
      <CardContent>
        <form
          id="register-form"
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
        >
          <FieldGroup>
            <form.Field
              name="name"
              children={(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>Name</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      aria-invalid={isInvalid}
                      placeholder="Your beautiful name"
                      autoComplete="off"
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            />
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
          <Button type="submit" form="register-form" className="cursor-pointer w-full">
            Register
          </Button>
        </Field>
        <div className="mt-4">
          <Link className="font-normal text-sm" to={'/auth/login'}>
            Go to <span className="font-bold underline text-blue-500">Login</span>
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
}
